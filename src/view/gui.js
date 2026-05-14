import guiStyles from './gui_styles.css';
import { eventMaster } from './event_master.js';

export function Gui(list_collection){
    const collection = list_collection;
    const eventMain = eventMaster(collection);
    const container = document.querySelector('.container');

    const addListBtn = document.querySelector('#add_list');

    const refresh_lists = function(){
        container.innerHTML = '';
        if(collection.list.length === 0){
            const p = document.createElement('p');
            p.textContent = 'This look desertic... Try adding a list!';
            p.style.fontSize = '48px';
            p.style.textAlign = 'center';
            container.appendChild(p);
        }
        for(let i of collection.list){
            const list_card = document.createElement('div');
            list_card.className = 'list_card';

            const name = document.createElement('div');
            name.className = 'name';
            name.textContent=i.name;
            name.dataset.name = i.name;
            name.style.fontSize = '1.2rem';
            name.style.fontWeight = 'bold';

            const tasksTodo = document.createElement('table');
            tasksTodo.className = 'tasks_todo';

            const todos = document.createElement('tbody');
            todos.className = 'todos';

            const tableHead = document.createElement('thead');
            tableHead.className = 'table_head'

            tasksTodo.appendChild(tableHead);

            eventMain.nameEventListener(name, container, list_card, tableHead, i, refresh_lists);

            for(let j of i.todos){
                const todo = document.createElement('tr');
                todo.className = 'todo';
                todo.dataset.id = j.id;
                if(j.priority === 'high'){
                    todo.style.borderLeft = '3px solid red';
                }else if(j.priority === 'medium'){
                    todo.style.borderLeft = '3px solid orange';
                }else{
                    todo.style.borderLeft = '3px solid green';
                }

                const check = document.createElement('input');
                check.className = 'checkbox';
                check.type='checkbox';
                if(j.done == true){
                    check.checked = true;
                    todo.style.textDecoration = 'line-through';
                }
                const check_td = document.createElement('td');
                check_td.appendChild(check);
                check_td.className = 'check_td';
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

                eventMain.todoAddEventListener(todo, i, j, refresh_lists);

                todo.appendChild(check_td);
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