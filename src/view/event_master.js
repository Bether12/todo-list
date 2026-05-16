import { parseISO, format } from 'date-fns' ;

export const eventMaster = function(collection){
    function addListEventListener(element, container, refresher){
        element.addEventListener('click',(e)=>{
            const dialog = document.createElement('dialog');
            dialog.className = 'dialog';

            //Dialog components
            const form = document.createElement('form');
            form.action = 'dialog';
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

            //Dialog-closing event
            formBtn.addEventListener('click', (e)=>{
                e.preventDefault();
                if(form.checkValidity() === false){
                    form.reportValidity();
                    return;
                }
                collection.addList(input.value);
                refresher();
            });

            form.appendChild(label);
            form.appendChild(input);
            form.appendChild(formBtn);
            dialog.appendChild(form);
            container.appendChild(dialog);
            dialog.showModal();
        });
    };

    function nameEventListener(element, container, list_card, tableHead, list_iter, refresh_lists){
        element.addEventListener('click', (e)=>{
            list_card.style.height = '100%';
                
            const children = e.target.children;
            if(Array.from(children).find(a => a.className === 'add_task')){
                return;
            }

            const headRow = document.createElement('tr');
            headRow.className = 'head_row';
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

            //create subtask for each task
            if(tableHead.parentElement.childNodes[1]){
                const DOMTodos = tableHead.parentElement.childNodes[1].childNodes;
                let counter = 0;
                for(let todo of list_iter.todos){
                    let selectedTodo = DOMTodos[counter];
                    if(selectedTodo.className === 'checklist'){
                        counter++;
                        selectedTodo = DOMTodos[counter];
                        if(!selectedTodo) break;
                    }
                    const checkList = document.createElement('ul');
                    checkList.className = 'checklist';
                    checkList.style.listStyle = 'none';

                    const addSubtaskButton = document.createElement('button');
                    addSubtaskButton.textContent = 'Add Subtask';
                    addSubtaskButton.className = 'add_subtask';
                    addSubtaskButton.addEventListener('click', (e)=>{
                        const dialog = document.createElement('dialog');
                        dialog.className = 'dialog';

                        const form = document.createElement('form');
                        form.action = 'dialog';
                        const label = document.createElement('label');
                        label.textContent = "New subtask's description:";
                        label.htmlFor = 'subtask_input';
                        const input = document.createElement('input');
                        input.required = true;
                        input.id = 'subtask_input';
                        input.placeholder = 'Be awesome';
                        input.minLength = 2;
                        const button = document.createElement('button');
                        button.textContent = 'Add subtask';
                        button.addEventListener('click', (e)=>{
                            e.preventDefault();
                            if(form.checkValidity() === false){
                                form.reportValidity();
                                return;
                            }
                            collection.addSubTask(list_iter.name, todo.id ,input.value);
                            refresh_lists();
                        });

                        form.appendChild(label);
                        form.appendChild(input);
                        form.appendChild(button);
                        dialog.appendChild(form);
                        container.appendChild(dialog);
                        dialog.showModal();
                    });
                    
                    for(let subtask of todo.checklist){
                        const subTask = document.createElement('li');
                        subTask.className = 'subtask';
                        subTask.dataset.id = subtask.id;
                        const check = document.createElement('input');
                        check.type = 'checkbox';
                        check.className = 'subtask_check';
                        subTask.textContent = subtask.description;
                        if(subtask.done === true){
                            check.checked = true;
                            subTask.style.textDecoration = 'line-through';
                        }
                        check.addEventListener('click', (e)=>{
                            collection.toggleSubTask(element.dataset.name, todo.id, subTask.dataset.id);
                            subTask.style.textDecoration = (subTask.style.textDecoration === 'line-through') ? 'none' : 'line-through';
                        });
                        subTask.addEventListener('click', (e)=>{
                            if(e.ctrlKey === true){
                                e.target.remove();
                                collection.deleteSubTask(list_iter.name, todo.id, subTask.dataset.id);
                            }else if(e.shiftKey === true){
                                const dialog = document.createElement('dialog');
                                dialog.className = 'dialog';

                                const form = document.createElement('form');
                                form.action = 'dialog';
                                const label = document.createElement('label');
                                label.textContent = "Subtask's new description:";
                                label.htmlFor = 'subtask_input';
                                const input = document.createElement('input');
                                input.id = 'subtask_input';
                                input.placeholder = 'Be awesome again';
                                input.minLength = 2;
                                const button = document.createElement('button');
                                button.textContent = 'Edit subtask';
                                button.type = 'submit';
                                button.addEventListener('click', (e)=>{
                                    e.preventDefault();
                                    if(form.checkValidity() === false){
                                        form.reportValidity();
                                        return;
                                    }
                                    collection.editSubTask(list_iter.name, todo.id, subTask.dataset.id, input.value);
                                    refresh_lists();
                                });

                                dialog.appendChild(label);
                                dialog.appendChild(input);
                                dialog.appendChild(button);
                                container.appendChild(dialog);
                                dialog.showModal();
                            }
                        });
                        subTask.insertBefore(check, subTask.childNodes[0]);
                        checkList.appendChild(subTask);
                    }
                    checkList.appendChild(addSubtaskButton);
                    selectedTodo.after(checkList);
                    counter++;
                }
            }

            const taskBtn = document.createElement('button');
            taskBtn.className = 'add_task';
            taskBtn.textContent = 'Add Task';
            element.appendChild(taskBtn);

            //Task adding button click event handler
            taskBtn.addEventListener('click', (e)=>{
                e.stopPropagation();
                const taskDialog = document.createElement('dialog');
                taskDialog.className = 'dialog';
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
                    e.stopPropagation();
                    e.preventDefault();
                    if(taskForm.checkValidity() === false){
                        taskForm.reportValidity();
                        return;
                    }
                    const taskDescription = taskDescripInput.value.trim().length === 0 ? '. . .' : taskDescripInput.value;
                    collection.addTodo(list_iter.name, 
                        taskNameInput.value, 
                        taskDescription,
                        format(parseISO(taskDateInput.value), 'dd/MM/yyyy HH:mm'),
                        taskPrInput.value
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
            deleteListBtn.className = 'delete_list';
            deleteListBtn.textContent = 'Delete List';
            element.appendChild(deleteListBtn);
            deleteListBtn.addEventListener('click', (e)=>{
                e.stopPropagation();
                collection.deleteList(list_iter.name);
                for(let child of container.children){
                    if(Array.from(child.childNodes).find(child => child.className === 'name').dataset.name === list_iter.name){
                        child.remove();
                    }
                }
            });
        });

        //Reverse operation for list name click
        element.addEventListener('dblclick', (e)=>{
            list_card.style.height = 'auto';
            Array.from(element.childNodes).find(child => child.className === 'add_task').remove();
            Array.from(element.childNodes).find(child => child.className === 'delete_list').remove();
            Array.from(tableHead.childNodes).find(child => child.className === 'head_row').remove();
            if(tableHead.parentElement.childNodes[1]){
                const todos = Array.from(tableHead.parentElement.childNodes[1].childNodes);
                for(let todo of todos){
                    if(todo.className === 'checklist' || todo.className === 'add_subtask'){
                        todo.remove();
                    }
                }
            }
        });
    };

    function checkEventListener(element, list_iter, todo_iter, todo_row){
        element.addEventListener('click', (e)=>{
            e.stopPropagation();
            collection.toggleDoneTodo(list_iter.name, todo_iter.id);
            todo_row.style.textDecoration = (todo_row.style.textDecoration === 'line-through') ? 'none' : 'line-through';
        }); 
    };

    function todoAddEventListener(element, list_iter, todo_iter, refresh_lists){
        element.addEventListener('click', (e)=>{
            e.stopPropagation();
            if(e.ctrlKey === true){
                e.stopPropagation();
                const task = e.target;
                const taskId = task.closest('.todo').dataset.id;
                if(task){
                    const listName = task.closest('.list_card').childNodes[0].dataset.name;
                    collection.deleteTodo(listName, taskId);
                    refresh_lists();
                }
            }

            const td = e.target.closest('td');
            if(!td){
                return;
            }
            
            if(td.className === 'check_td'){
                if(td.childNodes.length > 1){
                    return;
                }
                const div = document.createElement('div');
                div.className = 'check_div';

                const newLabel = document.createElement('label');
                newLabel.textContent = 'New Priority:';
                newLabel.htmlFor = `priority_input_${td.closest('tr').dataset.id}`;
                const newInput = document.createElement('select');
                const option1 = document.createElement('option');
                option1.value = 'high';
                option1.textContent = 'High';
                const option2 = document.createElement('option');
                option2.value = 'medium'
                option2.textContent = 'Medium';
                const option3 = document.createElement('option');
                option3.value = 'low';
                option3.textContent = 'Low';
                newInput.id = `priority_input_${td.closest('tr').dataset.id}`;
                newInput.appendChild(option1);
                newInput.appendChild(option2);
                newInput.appendChild(option3);
                const newButton = document.createElement('button');
                newButton.textContent = 'Edit';
                newButton.addEventListener('click', (e)=>{
                    collection.editTodo(list_iter.name, todo_iter.id, 'priority', newInput.value);
                    div.remove();
                    refresh_lists();
                });

                div.appendChild(newLabel);
                div.appendChild(newInput);
                div.appendChild(newButton);
                td.appendChild(div);

            }else if(td.className === 'title'){
                if(td.childNodes.length > 1){
                    return;
                }
                const div = document.createElement('div');
                div.className = 'title_div';

                const newLabel = document.createElement('label');
                newLabel.textContent = 'New Title:';
                newLabel.htmlFor = `title_input_${td.closest('tr').dataset.id}`;
                const newInput = document.createElement('input');
                newInput.placeholder = 'My new task';
                newInput.id = `title_input_${td.closest('tr').dataset.id}`;
                const newButton = document.createElement('button');
                newButton.textContent = 'Edit';
                newButton.addEventListener('click', (e)=>{
                    collection.editTodo(list_iter.name, todo_iter.id, 'title', newInput.value);
                    div.remove();
                    refresh_lists();
                });

                div.appendChild(newLabel);
                div.appendChild(newInput);
                div.appendChild(newButton);
                td.appendChild(div);
            }else if(td.className === 'description'){
                if(td.childNodes.length > 1){
                    return;
                }
                const div = document.createElement('div');
                div.className = 'description_div';

                const newLabel = document.createElement('label');
                newLabel.htmlFor = `description_input_${td.closest('tr').dataset.id}`;
                newLabel.textContent = 'New Description:';
                const newInput = document.createElement('input');
                newInput.placeholder = 'My new task is awesome!';
                newInput.id = `description_input_${td.closest('tr').dataset.id}`;
                const newButton = document.createElement('button');
                newButton.textContent = 'Edit';
                newButton.addEventListener('click', (e)=>{
                    collection.editTodo(list_iter.name, todo_iter.id, 'description', newInput.value);
                    div.remove();
                    refresh_lists();
                });

                div.appendChild(newLabel);
                div.appendChild(newInput);
                div.appendChild(newButton);
                td.appendChild(div);
            }else if(td.className === 'due_date'){
                if(td.childNodes.length > 1){
                    return;
                }
                const div = document.createElement('div');
                div.className = 'date_div';

                const newLabel = document.createElement('label');
                newLabel.htmlFor = `date_input_${td.closest('tr').dataset.id}`;
                newLabel.textContent = 'New Due Date:';
                const newInput = document.createElement('input');
                newInput.type = 'datetime-local';
                newInput.id = `date_input_${td.closest('tr').dataset.id}`;
                const newButton = document.createElement('button');
                newButton.textContent = 'Edit';
                newButton.addEventListener('click', (e)=>{
                    collection.editTodo(list_iter.name, todo_iter.id, 'dueDate', newInput.value);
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

        element.addEventListener('click', (e)=>{
            e.stopPropagation();
            const td = e.target.closest('td');
            if(!td){
                return;
            }else if(e.shiftKey === true){
                if(td.className === 'check_td' && td.childNodes.length > 1){
                    td.removeChild(td.childNodes[1]);
                }else if(td.className === 'title' && td.childNodes.length > 1){
                    td.removeChild(td.childNodes[1]);
                }else if(td.className === 'description' && td.childNodes.length > 1){
                    td.removeChild(td.childNodes[1]);
                }else if(td.className === 'due_date' && td.childNodes.length > 1){
                    td.removeChild(td.childNodes[1]);
                }
            }
        });
    };

    return {
        addListEventListener, 
        nameEventListener,
        checkEventListener,
        todoAddEventListener,
    };
};