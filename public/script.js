const deleteButtons = document.querySelectorAll('.delete-btn');

deleteButtons.forEach(button => {
    button.addEventListener('click', () => {
        const id = button.dataset.id;

        fetch(`/api/tasks/${id}`, {
            method: 'DELETE'
        })
            .then(response => {
                if (!response.ok) {
                    throw new Error('Failed to delete task.');
                }
                location.reload();
            })
            .catch(error => {
                console.log(error);
            });
    });
});

const taskForm = document.querySelector('#taskForm');

taskForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const title = document.querySelector('#title').value;

    fetch(`/tasks`, {
        method: 'POST',
        headers: {
            'Content-type': 'application/json'
        },
        body: JSON.stringify({
            title: title
        })
    })
        .then(response => {
            if (!response.ok) {
                throw new Error('Failed to add task.');
            }
            location.reload();
        })
        .catch(error => {
            console.log(error);
        });
})

const toggleButtons = document.querySelectorAll('.toggle-btn');

toggleButtons.forEach(button => {
    button.addEventListener('click', () => {
        const id = button.dataset.id;

        fetch(`/api/tasks/${id}`, {
            method: 'PATCH',
            headers: {
                'Content-type': 'application/json'
            },
            body: JSON.stringify({
                completed: button.dataset.completed !== 'true'
            })
        })
            .then(response => {
                if (!response.ok) {
                    throw new Error('Failed to update task.');
                }
                return response.json();
            })
            .then(task => {
                location.reload();
            })
            .catch(error => {
                console.log(error);
            });
    })
})

const editButtons = document.querySelectorAll('.edit-btn');

editButtons.forEach(button => {
    button.addEventListener('click', () => {
        const id = button.dataset.id;
        const title = button.dataset.title;
        const newTitle = prompt('Enter new title: ', title);

        if(newTitle === null){
            return;
        }

        fetch(`/api/tasks/${id}`, {
            method: 'PATCH',
            headers: {
                'Content-type': 'application/json'
            },
            body: JSON.stringify({
                title: newTitle
            })
        })
            .then(response => {
                if (!response.ok) {
                    throw new Error('Failed to update task.');
                }
                location.reload();
            })
            .catch(error => {
                console.log(error);
            });
    })
})