document.addEventListener('DOMContentLoaded',function(){

    const list = document.querySelector('#task-list ul');
    const forms = document.forms;

    list.addEventListener('click', (e) =>{
        if(e.target.className == 'delete'){
            const li = e.target.parentElement;
            li.parentNode.removeChild(li);
        }

    });

    // add task
    const addForm = forms['add-task'];
    addForm.addEventListener('submit', function(e){
        e.preventDefault();


    // creating elements
    const value = addForm.querySelector('input[type="text"]').value;
    const li = document.createElement('li');
    const taskName = document.createElement('span');
    const deleteBtn = document.createElement('span');


    //add text content
    taskName.textContent = value;
    deleteBtn.textContent = 'delete';


    //add classes
    taskName.classList.add('name');
    deleteBtn.classList.add('delete');

   

    //append to DOM
    li.appendChild(taskName);
    li.appendChild(deleteBtn);
    list.appendChild(li);

     });


});
