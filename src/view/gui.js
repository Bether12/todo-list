import guiStyles from './gui_styles.css';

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

            const name = document.createElement('div');
            name.className = 'name';
            name.textContent=i.name;

            const todos = document.createElement('table');
            todos.className = 'todos';

            //Must be fixed since it adds buttons whenever clicked even when heightened 
            name.addEventListener('click', (e)=>{
                list_card.style.height = '100%';
                
                const children = e.target.children;
                if(children.namedItem('add_task')){
                    return;
                }
                const taskBtn = document.createElement('button');
                taskBtn.name = 'add_task';
                taskBtn.className = 'add_task';
                taskBtn.textContent = 'Add Task';
                name.appendChild(taskBtn);
            });

            name.addEventListener('dblclick', (e)=>{
                list_card.style.height = 'auto';
                name.removeChild(name.children.namedItem('add_task'));
            });

            for(let j of i.todos){
                const todo = document.createElement('tr');
                todo.className = 'todo';
                if(j.priority === 'high'){
                    todo.style.borderLeft = '3px solid red';
                }else if(j.priority === 'medium'){
                    todo.style.borderLeft = '3px solid orange';
                }else{
                    todo.style.borderLeft = '3px solid green';
                }

                const check = document.createElement('input');
                check.type='checkbox';
                const title = document.createElement('td');
                title.textContent = `${j.title}`;
                const description = document.createElement('td');
                description.textContent = `${j.description}`;
                const dueDate = document.createElement('td');
                dueDate.textContent = `${j.dueDate}`;
                todo.appendChild(check);
                todo.appendChild(title);
                todo.appendChild(description);
                todo.appendChild(dueDate);
                todos.appendChild(todo);
            }
            list_card.appendChild(name);
            list_card.appendChild(todos);
            container.appendChild(list_card);
        } 
    };


    return {refresh_lists};
};