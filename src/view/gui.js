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
        input.minLength = 2;
        input.name = 'name_input';
        input.required = true;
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
            name.style.fontSize = '1.2rem';
            name.style.fontWeight = 'bold';

            const tasksTodo = document.createElement('table');
            tasksTodo.className = 'tasks_todo';

            const todos = document.createElement('tbody');
            todos.className = 'todos';

            const tableHead = document.createElement('thead');
            tableHead.id = 'table_head'

            tasksTodo.appendChild(tableHead);

            //Must be fixed since it adds buttons whenever clicked even when heightened 
            name.addEventListener('click', (e)=>{
                list_card.style.height = '100%';
                
                const children = e.target.children;
                if(children.namedItem('add_task')){
                    return;
                }

                const headRow = document.createElement('tr');
                headRow.id = 'head_row';
                const tableStatus = document.createElement('th');
                tableStatus.textContent = 'Status';
                tableStatus.scope = 'column';
                const tableName = document.createElement('th');
                tableName.textContent = 'Name';
                tableName.scope = 'column';
                const tableDescription = document.createElement('th');
                tableDescription.textContent = 'Description';
                tableDescription.scope = 'column';
                const tableDueDate = document.createElement('th');
                tableDueDate.textContent = 'Due Date';
                tableDueDate.scope = 'column';

                headRow.appendChild(tableStatus);
                headRow.appendChild(tableName)
                headRow.appendChild(tableDescription);
                headRow.appendChild(tableDueDate);
                tableHead.appendChild(headRow);

                const taskBtn = document.createElement('button');
                taskBtn.name = 'add_task';
                taskBtn.className = 'add_task';
                taskBtn.textContent = 'Add Task';
                name.appendChild(taskBtn);
                taskBtn.addEventListener('click', (e)=>{
                    e.stopPropagation();
                    const taskDialog = document.createElement('dialog');
                    const taskForm = document.createElement('form');
                    taskForm.action='dialog';

                    //name input
                    const taskNameLabel = document.createElement('label');
                    taskNameLabel.htmlFor = 'task_name_input';
                    taskNameLabel.textContent = 'Task name:';
                    const taskNameInput = document.createElement('input');
                    taskNameInput.id = 'task_name_input';
                    taskNameInput.placeholder = 'My Task';
                    taskNameInput.minLength = 2;
                    taskNameInput.required = true;

                    //description input
                    const taskDescripLabel = document.createElement('label');
                    taskDescripLabel.htmlFor = 'task_descrip_input';
                    taskDescripLabel.textContent = 'Task description:';
                    const taskDescripInput = document.createElement('input');
                    taskDescripInput.id = 'task_descrip_input';
                    taskDescripInput.placeholder = 'My task is awesome';
                    
                    //due date input
                    const taskDateLabel = document.createElement('label');
                    taskDateLabel.htmlFor = 'task_date_input';
                    taskDateLabel.textContent = 'Due Date:';
                    const taskDateInput = document.createElement('input');
                    taskDateInput.id = 'task_date_input';
                    taskDateInput.type = 'datetime-local';
                    taskDateInput.required = true;
                    const currentDate = new Date();
                    
                    //priority input
                    const taskPrLabel = document.createElement('label');
                    taskPrLabel.htmlFor = 'task_pr_input';
                    taskPrLabel.textContent = 'Priority Level:';
                    const taskPrInput = document.createElement('select');
                    taskPrInput.id = 'task_pr_input';
                    taskPrInput.required = true;
                    const highOpt = document.createElement('option');
                    highOpt.textContent = 'High';
                    highOpt.value = 'high';
                    const mediumOpt = document.createElement('option');
                    mediumOpt.textContent = 'Medium';
                    mediumOpt.value = 'medium';
                    const lowOpt = document.createElement('option');
                    lowOpt.textContent = 'Low';
                    lowOpt.value = 'low';

                    const btn = document.createElement('button');
                    btn.type = 'submit';
                    btn.textContent = 'Add Task';
                    btn.addEventListener('click', (e)=>{
                        e.preventDefault();
                        collection.addTodo(i.name, 
                            taskNameInput.value, 
                            taskDescripInput.value,
                            taskDateInput.value,
                            taskPrInput.value,
                            undefined,
                            undefined
                        );
                        taskDialog.close();
                        refresh_lists();
                    });

                    taskForm.appendChild(taskNameLabel);
                    taskForm.appendChild(taskNameInput);
                    taskForm.appendChild(taskDescripLabel);
                    taskForm.appendChild(taskDescripInput);
                    taskForm.appendChild(taskDateLabel);
                    taskForm.appendChild(taskDateInput);
                    taskForm.appendChild(taskPrLabel);
                    taskPrInput.appendChild(highOpt);
                    taskPrInput.appendChild(mediumOpt);
                    taskPrInput.appendChild(lowOpt);
                    taskForm.appendChild(taskPrInput);
                    taskForm.appendChild(btn);
                    taskDialog.appendChild(taskForm);
                    container.appendChild(taskDialog);
                    taskDialog.showModal();
                });

                const deleteListBtn = document.createElement('button');
                deleteListBtn.id = 'delete_list';
                deleteListBtn.textContent = 'Delete List';
                name.appendChild(deleteListBtn);
                deleteListBtn.addEventListener('click', (e)=>{
                    e.stopPropagation();
                    collection.deleteList(i.name);
                    refresh_lists();
                });
            });

            name.addEventListener('dblclick', (e)=>{
                list_card.style.height = 'auto';
                name.removeChild(name.children.namedItem('add_task'));
                name.removeChild(name.children.namedItem('delete_list'));
                tableHead.removeChild(tableHead.children.namedItem('head_row'));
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

                check.addEventListener('click', (e)=>{
                    collection.toggleDoneTodo(i.name, j.title);
                    todo.style.textDecoration = (todo.style.textDecoration === 'line-through') ? 'none' : 'line-through';
                    console.log(j.done);
                });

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
    };


    return {refresh_lists};
};