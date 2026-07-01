let post_url = `https://jsonplaceholder.typicode.com/posts`;




const spinner      = document.getElementById('spinner');
const titleControl = document.getElementById('title');
const bodyControl  = document.getElementById('body');


const addPost    =document.getElementById('addPost');
const updatePost =document.getElementById('updatePost');

const postForm   =document.getElementById('postForm');
const postContainer= document.getElementById('postContainer');









function snackbar(msg,icon){ 
     swal.fire({ 
          title:msg,
          icon:icon,
          timer:3000
     })
}


function tooltip(){ 
     $(function () {
        $('[data-toggle="tooltip"]').tooltip()
        })
}




function fetchPost(){ 
     spinner.classList.remove('d-none');
     fetch(post_url,{ 
         method:'GET',
         headers:{ 
             'content-type':'applicaiton/json',
             Auth:'Get token from'
         }
     })
      .then(res=>{ 
          if(res.ok){ 
              return res.json();
          }else{ 
              throw new Error(res)
          }
      })

      .then((data)=>{  
              createCards(data);
               tooltip();
      })
      .catch((err)=>{ 
         snackbar(err,'error');
      })
      .finally(()=>{ 
           spinner.classList.add('d-none');
      })
}

fetchPost();
function createCards(arr){ 
      let res = "";
      arr.forEach((ele)=>{ 
        res +=`<div class="col-md-4 ffset-md-2 mt-4 mb-4" id=${ele.id}>
                      <div class="card postCard h-100">
                        <div class="card-header" data-toggle="tooltip" data-placement="top" title="${ele.title}">
                              <h3>${ele.title}</h3>
                        </div>
                        <div class="card-body">
                             <h4>${ele.body}</h4></h4>
                        </div>
                            
                        <div class="card-footer d-flex justify-content-between ">
                            <button onclick="onEdit(this)" class="btn btn-inline-block btn-outline-primary">Edit</button>
                            <button onclick="onRemove(this)" class="btn btn-inline-block btn-outline-danger">Remove</button>
                        </div>
                     </div>
                </div>`
      });
      postContainer.innerHTML= res;
}

function  onSubmit(eve){ 
       spinner.classList.remove('d-none');
           eve.preventDefault();
          let newObj = { 
               title:titleControl.value ,
               body:bodyControl.value ,
            } 



            fetch(post_url,{ 
                 method:'POST',
                 headers:{ 
                    'content-type':'applicaiton/json',
                      Auth:'Get token from'  
                 },
                 body:JSON.stringify(newObj)
              })
            .then((res)=>{ 
                 if(res.ok){ 
                     return  res.json();
                 }else{ 
                     throw new Error(res);
                 }
              })
           .then(()=>{ 
              createSingleCard(newObj); 
              tooltip();
             })
          .catch((err)=>{
            snackbar(err,'error');
             })
          .finally(()=>{  
             spinner.classList.add('d-none');
          })
 
    }
 

    function createSingleCard(newObj){ 
           let div = document.createElement('div');
               div.id= newObj.id ;
               div.className = 'col-md-4 ffset-md-2 mt-4 mb-4';
         
               div.innerHTML =` <div class="card postCard h-100">
                                <div class="card-header" data-toggle="tooltip" data-placement="top" title="${newObj.title}">
                                    <h3>${newObj.title}</h3>
                                </div>
                                <div class="card-body">
                                    <h4>${newObj.body}</h4></h4>
                                </div>
                                    
                                <div class="card-footer d-flex justify-content-between ">
                                    <button onclick="onEdit(this)" class="btn btn-inline-block btn-outline-primary">Edit</button>
                                    <button onclick="onRemove(this)" class="btn btn-inline-block btn-outline-danger">Remove</button>
                                </div>
                            </div>`

         postContainer.prepend(div);                       
    }



  function onRemove(ele){ 
            spinner.classList.remove('d-none');
                
             let removeId = ele.closest('.col-md-4').id;
             let removeUrl =`${post_url}/${removeId}`;

           
            fetch(removeUrl,{ 
                 method:'DELETE',
                 headers:{ 
                    'content-type':'application/json',
                    Auth:'Get token from'
                 }
            })
            .then((res)=>{ 
                 if(!res.ok){ 
                   throw new Error(res)
                }
                 return ;
            }) 
            .then(()=>{ 
                 Swal.fire({
                title: "Are you sure?",
                text: "You won't be able to revert this!",
                icon: "warning",
                showCancelButton: true,
                confirmButtonColor: "#3085d6",
                cancelButtonColor: "#d33",
                confirmButtonText: "Yes, delete it!"
                }).then((result) => {
                if (result.isConfirmed){ 

                    document.getElementById(removeId).remove();
                    snackbar('Delete successfully','success'); 
                }
            });
            })
            .catch((err)=>{
                 snackbar(err,'error')
            })
            .finally(()=>{ 
                spinner.classList.add('d-none');
            })
        } 
                

  function onEdit(ele){ 
             spinner.classList.remove('d-none');
                
             let editId = ele.closest('.col-md-4').id;
              localStorage.setItem('editId',editId);
             let editUrl =`${post_url}/${editId}`;
        
             fetch(editUrl,{ 
                 method:'GET' ,
                 headers:{ 
                    'content-type':'application/json',
                    Auth:'Get token from' 
                 }

             })
             .then(res=>{ 
                 if(res.ok){ 
                     return res.json();
                 }else{ 
                     throw new Error(res);
                 }
             })
             .then((editObj)=>{ 
                   titleControl.value  =editObj.title ;
                   bodyControl.value  =editObj.body ;
               
                   addPost.classList.add('d-none');
                   updatePost.classList.remove('d-none');
                   window.scrollTo({top:0,behavior:'smooth'});
             })
             .catch((err)=>{ 
                  snackbar(err,'error');
             })
             .finally(()=>{ 
                   spinner.classList.add('d-none')
             })
  }





 function onUpdate(){
     let updateId= localStorage.getItem('editId');

     let updateUrl =`${post_url}/${updateId}`;
     let updateObj= { 
            title:titleControl.value ,
            body:bodyControl.value ,

     }


     fetch(updateUrl,{ 
            method:'PATCH',
            body:JSON.stringify(updateObj),
            headers:{ 
                'content-type':'application/json',
                Auth:'Get token from'  
            }
     })
     .then((res)=>{ 
               if(res.ok){ 
                 return res.json();
               
                }else{
                    throw new Error(res);
                }
     })
     .then(()=>{ 
         let div = document.getElementById(updateId);
                    div.innerHTML= `<div class="card postCard h-100">
                                <div class="card-header" data-toggle="tooltip" data-placement="top" title="${updateObj.title}">
                                    <h3>${updateObj.title}</h3>
                                </div>
                                <div class="card-body">
                                    <h4>${updateObj.body}</h4></h4>
                                </div>
                                    
                                <div class="card-footer d-flex justify-content-between ">
                                    <button onclick="onEdit(this)" class="btn btn-inline-block btn-outline-primary">Edit</button>
                                    <button onclick="onRemove(this)" class="btn btn-inline-block btn-outline-danger">Remove</button>
                                </div>
                            </div>`; 
              addPost.classList.remove('d-none');
              updatePost.classList.add('d-none');
              div.scrollIntoView({block:'center',behavior:'smooth'});  
              
              snackbar('Post updated successfully..', 'success');
            })
            .catch((err)=>{ 
                  snackbar(err,'error');
             })
             .finally(()=>{ 
                   spinner.classList.add('d-none')
             })
 }





    postForm.addEventListener('submit', onSubmit);
    updatePost.addEventListener('click', onUpdate);