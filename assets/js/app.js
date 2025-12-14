var cl=console.log;

$(function () {
  $('[data-toggle="tooltip"]').tooltip()
})

let cards=``;
posts.forEach(function(post, i){
	cards+=
	`<div class="col-md-4 mb-4">
      <div class="card h-100">
         <div class="card-header">
             <h3 class="mb-0" data-toggle="tooltip" data-placement="top" title="${posts[i].title}">${posts[i].title}</h3>
          </div>
         <div class="card-body">
		 <p>${posts[i].body}</p>
         </div>
          <div class="card-footer d-flex justify-content-between">
                    <button class="btn btn-sm btn-outline-danger">edit</button>
                     <button class="btn btn-sm btn-outline-primary">remove</button>


           </div>
        </div>

     </div>`
	
	
	
	
})
const container=document.getElementById("container");
container.innerHTML=cards;