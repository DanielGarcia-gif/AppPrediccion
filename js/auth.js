// REGISTER

const registerForm = document.querySelector('#registerForm');

if (registerForm) {

    registerForm.addEventListener('submit', (e) => {

        e.preventDefault();

        const username = document.querySelector('#registerUsername').value;
        const email = document.querySelector('#registerEmail').value;
        const password = document.querySelector('#registerPassword').value;
        const confirmPassword = document.querySelector('#registerConfirmPassword').value;

        if (
            username === '' ||
            email === '' ||
            password === '' ||
            confirmPassword === ''
        ) {

            alert('Completa todos los campos');
            return;

        }

        if (password !== confirmPassword) {

            alert('Las contraseñas no coinciden');
            return;

        }

        const user = {
            username,
            email,
            password
        };

        localStorage.setItem(
            'academicUser',
            JSON.stringify(user)
        );

        alert('Cuenta creada correctamente');

        window.location.href = 'login.html';

    });

}




// LOGIN

const loginForm = document.querySelector('#loginForm');

if (loginForm) {

    loginForm.addEventListener('submit', (e) => {

        e.preventDefault();

        const email = document.querySelector('#loginEmail').value;
        const password = document.querySelector('#loginPassword').value;

        const savedUser = JSON.parse(
            localStorage.getItem('academicUser')
        );

        if (!savedUser) {

            alert('No existe una cuenta registrada');
            return;

        }

        if (
            email === savedUser.email &&
            password === savedUser.password
        ) {

            localStorage.setItem(
                'isLoggedIn',
                'true'
            );

            localStorage.setItem(
                'loggedUser',
                savedUser.username
            );

            alert('Inicio de sesión exitoso');

            window.location.href = 'index.html';

        }
        else {

            alert('Correo o contraseña incorrectos');

        }

    });

}


// USER

const authButtons = document.querySelector('#authButtons');

if (authButtons) {

    const isLoggedIn = localStorage.getItem('isLoggedIn');
    const loggedUser = localStorage.getItem('loggedUser');

    if (isLoggedIn === 'true') {

        authButtons.innerHTML = `
            <span class="text-white fw-semibold">
                Hola, ${loggedUser}
            </span>

            <button
                class="btn btn-danger btn-sm"
                id="logoutBtn"
            >
                Cerrar sesión
            </button>
        `;

        const logoutBtn = document.querySelector('#logoutBtn');

        logoutBtn.addEventListener('click', () => {

            localStorage.removeItem('isLoggedIn');
            localStorage.removeItem('loggedUser');

            window.location.href = 'login.html';

        });

    }

}