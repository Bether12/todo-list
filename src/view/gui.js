export function Gui(list_collection){
    const collection = list_collection;
    const container = document.querySelector('.container');
    const addListBtn = document.querySelector('#add_list');

    addListBtn.addEventListener('click',(e)=>{
        const dialog = document.createElement('dialog');

        //Dialog components
        const form = document.createElement('form');
        form.action='dialog';
        const label = document.createElement('label');
        label.textContent = 'List name:';
        label.htmlFor = 'name_input';
        const input = document.createElement('input');
        input.id = 'name_input';
        input.placeholder = 'My List';
        input.minLength = 1;
        input.name = 'name_input';
        const formBtn = document.createElement('button');
        formBtn.type='submit';
        formBtn.textContent = 'Add';
        formBtn.addEventListener('click', (e)=>{
            e.preventDefault();
            collection.addList(input.value);
            refresh_lists();
            dialog.close();
        });

        form.appendChild(label);
        form.appendChild(input);
        form.appendChild(formBtn);
        dialog.appendChild(form);
        container.appendChild(dialog);
        dialog.showModal();
    });

    const refresh_lists = function(){
        container.innerHTML = '';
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


    return {refresh_lists};
};