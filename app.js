let tasksData = {}

const todo = document.querySelector('#todo')



const progress = document.querySelector('#progress')

const done = document.querySelector('#done')

const tasks = document.querySelectorAll('.task')
// add task button ki id ko access kery gy
const toggleModalButton = document.querySelector('#toggle-modal')

const modal = document.querySelector('.modal')

const modalbg = document.querySelector('.modal .bg')
// btn ko access kery gy
const addTaskBtn = document.querySelector('#add-new-task')

let dragElement = null


// localStorage update karne ka function
function saveToLocalStorage() {
    [todo, progress, done].forEach(col => {
        const tasks = col.querySelectorAll('.task');
        const count = col.querySelector('.right');
        tasksData[col.id] = Array.from(tasks).map(t => {
            return {
                title: t.querySelector('h2').innerText,
                desc: t.querySelector('p').innerText
            }
        })
        count.innerText = tasks.length;
    })
    localStorage.setItem('tasks', JSON.stringify(tasksData));
}



if (localStorage.getItem('tasks')) {
    const data = JSON.parse(localStorage.getItem('tasks'));
    for (const col in data) {
        const column = document.querySelector(`#${col}`)
        data[col].forEach(task => {
            const div = document.createElement('div')
            div.classList.add('task')
            div.setAttribute('draggable', 'true')
            div.innerHTML = `<h2>${task.title}</h2>
                    <p>${task.desc}</p>
                     <button>Delete</button>`
            column.appendChild(div)

            div.addEventListener('drag', (e) => {
                dragElement = div
            })

            const deleteButton = div.querySelector('button');
            deleteButton.addEventListener('click', () => {
                div.remove();
                saveToLocalStorage(); //  localStorage bhi update karo
            })
        })

        const tasks = column.querySelectorAll('.task');
        const count = column.querySelector('.right');
        count.innerText = tasks.length;
    }
}


tasks.forEach(task => {
    task.addEventListener('drag', (e) => {
        //   console.log('dragging',e)
        dragElement = task;
    })
})

function addDragEventOnColum(colum) {
    colum.addEventListener('dragenter', (e) => {
        e.preventDefault();
        colum.classList.add('hover-over');
    })
    colum.addEventListener('dragleave', (e) => {
        e.preventDefault();
        colum.classList.remove('hover-over')
    })
    // element ko drag kerny k loiye dragover event
    colum.addEventListener('dragover', (e) => {
        e.preventDefault();
    })
    // ement ko drop kerny k liye
    colum.addEventListener('drop', (e) => {
        e.preventDefault();
        console.log('dropping', dragElement, colum)
        // element ko dosry colom main bhjne k liye
        colum.appendChild(dragElement);
        colum.classList.remove('hover-over');



        [todo, progress, done].forEach(col => {
            const tasks = col.querySelectorAll('.task');
            const count = col.querySelector('.right');
            tasksData[col.id] = Array.from(tasks).map(t => {
                return {
                    title: t.querySelector('h2').innerText,
                    desc: t.querySelector('p').innerText
                }
            })
            localStorage.setItem('tasks', JSON.stringify(tasksData));

            count.innerText = tasks.length;
        })






    })
}

// fuction ko call ker way ge hum 

addDragEventOnColum(todo);
addDragEventOnColum(progress);
addDragEventOnColum(done);

// add tast button 

toggleModalButton.addEventListener('click', (e) => {
    modal.classList.toggle('active');
});

modalbg.addEventListener('click', (e) => {
    modal.classList.remove('active');
});


addTaskBtn.addEventListener('click', () => {
    const taskTitle = document.querySelector('#task-title-input').value;
    const taskDec = document.querySelector('#task-desc-input').value;
    const div = document.createElement('div')

    div.classList.add('task')
    div.setAttribute('draggable', 'true')
    div.innerHTML = `<h2>${taskTitle}</h2>
                    <p>${taskDec}</p>
                     <button>Delete</button>`
    todo.appendChild(div);

    //  Delete button
    const deleteButton = div.querySelector('button');
    deleteButton.addEventListener('click', () => {
        div.remove();
        saveToLocalStorage(); //  localStorage bhi update karo
    })

    div.addEventListener('drag', (e) => {
        dragElement = div;
    })

    saveToLocalStorage(); //  add hone par save karo
    modal.classList.remove('active');

     document.querySelector('#task-title-input').value = '';
    document.querySelector('#task-desc-input').value = '';
})
