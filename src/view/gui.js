import guiStyles from './gui_styles.css';
import { eventMaster } from './event_master.js';

export function Gui(list_collection){
    const collection = list_collection;
    const eventMain = eventMaster(collection);
    const container = document.querySelector('.container');

    const addListBtn = document.querySelector('#add_list');

    const refresh_lists = function(){
        container.innerHTML = '';
        for(let i of collection.list){
            const list_card = document.createElement('div');
            list_card.className = 'list_card';

            const name = document.createElement('div');
            name.className = 'name';
            name.textContent=i.name;
            name.style.fontSize = '1.2rem';
            name.style.fontWeight = 'bold';

            const tasksTodo = document.createElement('table');
            tasksTodo.className = 'tasks_todo';

            const todos = document.createElement('tbody');
            todos.className = 'todos';

            const tableHead = document.createElement('thead');
            tableHead.id = 'table_head'

            tasksTodo.appendChild(tableHead);

            eventMain.nameEventListener(name, container, list_card, tableHead, i, refresh_lists);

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
                if(j.done == true){
                    check.checked = true;
                }
                const title = document.createElement('td');
                title.textContent = `${j.title}`;
                title.className = 'title';
                const description = document.createElement('td');
                description.textContent = `${j.description}`;
                description.className = 'description';
                const dueDate = document.createElement('td');
                dueDate.textContent = `${j.dueDate}`;
                dueDate.className = 'due_date';

                eventMain.checkEventListener(check, i, j, todo);

                todo.addEventListener('click', (e)=>{
                    e.stopPropagation();
                    const td = e.target.closest('td');
                    if(!td){
                        return;
                    }
                    
                    if(td.className === 'title'){
                        if(td.children.namedItem('title_div')){
                            return;
                        }
                        const div = document.createElement('div');
                        div.id = 'title_div';

                        const newLabel = document.createElement('label');
                        newLabel.textContent = 'New Title:';
                        newLabel.htmlFor = 'title_input';
                        const newInput = document.createElement('input');
                        newInput.placeholder = 'My new task';
                        newInput.id = 'title_input';
                        const newButton = document.createElement('button');
                        newButton.textContent = 'Edit';
                        newButton.addEventListener('click', (e)=>{
                            collection.editTodo(i.name, j.title, 'title', newInput.value);
                            div.remove();
                            refresh_lists();
                        });

                        div.appendChild(newLabel);
                        div.appendChild(newInput);
                        div.appendChild(newButton);
                        td.appendChild(div);
                    }else if(td.className === 'description'){
                        if(td.children.namedItem('description_div')){
                            return;
                        }
                        const div = document.createElement('div');
                        div.id = 'description_div';

                        const newLabel = document.createElement('label');
                        newLabel.htmlFor = 'description_input';
                        newLabel.textContent = 'New Description:';
                        const newInput = document.createElement('input');
                        newInput.placeholder = 'My new task is awesome!';
                        newInput.id = 'description_input';
                        const newButton = document.createElement('button');
                        newButton.textContent = 'Edit';
                        newButton.addEventListener('click', (e)=>{
                            collection.editTodo(i.name, j.title, 'description', newInput.value);
                            div.remove();
                            refresh_lists();
                        });

                        div.appendChild(newLabel);
                        div.appendChild(newInput);
                        div.appendChild(newButton);
                        td.appendChild(div);
                    }else if(td.className === 'due_date'){
                        if(td.children.namedItem('date_div')){
                            return;
                        }
                        const div = document.createElement('div');
                        div.id = 'date_div';

                        const newLabel = document.createElement('label');
                        newLabel.htmlFor = 'date_input';
                        newLabel.textContent = 'New Due Date:';
                        const newInput = document.createElement('input');
                        newInput.type = 'datetime-local';
                        newInput.id = 'date_input';
                        const newButton = document.createElement('button');
                        newButton.textContent = 'Edit';
                        newButton.addEventListener('click', (e)=>{
                            collection.editTodo(i.name, j.title, 'dueDate', newInput.value);
                            div.remove();
                            refresh_lists();
                        });

                        div.appendChild(newLabel);
                        div.appendChild(newInput);
                        div.appendChild(newButton);
                        td.appendChild(div);
                    }else{
                        return;
                    }
                });

                todo.addEventListener('dblclick', (e)=>{
                    e.stopPropagation();
                    const td = e.target.closest('td');
                    if(td.className === 'title' && td.children.namedItem('title_div')){
                        td.removeChild(td.children.namedItem('title_div'));
                    }else if(td.className === 'description' && td.children.namedItem('description_div')){
                        td.removeChild(td.children.namedItem('description_div'));
                    }else if(td.className === 'due_date' && td.children.namedItem('date_div')){
                        td.removeChild(td.children.namedItem('date_div'));
                    }
                });

                todo.appendChild(check);
                todo.appendChild(title);
                todo.appendChild(description);
                todo.appendChild(dueDate);
                todos.appendChild(todo);
                tasksTodo.appendChild(todos);
            }
            list_card.appendChild(name);
            list_card.appendChild(tasksTodo);
            container.appendChild(list_card);
        }
        
        eventMain.addListEventListener(addListBtn, container, refresh_lists);
    };


    return {refresh_lists};
};