export function Gui(list_collection){
    const collection = list_collection;
    const container = document.querySelector('.container');
    const addListBtn = document.querySelector('#add_list');

    addListBtn.addEventListener('click',(e)=>{
        const dialog = document.createElement('dialog');

        //Dialog components
        const form = document.createElement('form');
        form.action='dialog';
        const formBtn = document.createElement('button');
        formBtn.type='submit';
        formBtn.textContent = 'Add';
        formBtn.addEventListener('click', (e)=>{
            e.preventDefault();
            dialog.close();
        });

        form.appendChild(formBtn);
        dialog.appendChild(form);
        container.appendChild(dialog);
        dialog.showModal();
    });

    const create_lists = function(){
        for(let i of collection.list){
            const list_card = document.createElement('div');
            list_card.className = 'list_card';

            const name = document.createElement('p');
            name.className = 'name';
            name.textContent=i.name;

            const todos = document.createElement('div');
            todos.className = 'todos';
            for(let j of i.todos){
                const todo = document.createElement('p');
                todo.className = 'todo';
                todo.textContent = `${j.title} ${j.description}`;
                todos.appendChild(todo);
            }
            list_card.appendChild(name);
            list_card.appendChild(todos);
            container.appendChild(list_card);
        } 
    };


    return {create_lists};
};