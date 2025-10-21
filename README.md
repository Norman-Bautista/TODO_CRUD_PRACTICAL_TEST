# PHP Laravel Todo CRUD - Practical Test

This is a simple **Todo CRUD application** built with **Laravel (backend)** and **React (frontend)** for practical testing purposes.  

---

## Features

- **Create Todo** – Add new todos with title and description.
- **Read Todos** – View all todos, sorted by creation date.
- **Update Todo** – Toggle completed status, edit todo details.
- **Delete Todo** – Remove todos permanently.
- **Collapsible Descriptions** – Show/hide todo descriptions.
- **Modal Form** – Add new todos using a modal window.
- **CORS Enabled** – Frontend communicates with backend through API.
- **Axios** – Handles frontend API requests.

---

## Tech Stack

- **Backend:** PHP, Laravel 10, MySQL
- **Frontend:** React.js, Axios, TailwindCSS
- **Database:** MySQL
- **API:** RESTful routes via Laravel `api.php`

## Chalenges I encountered:

- The implementation and setup: I took a long time setting up the laravel framework because it didn't zipped the libraries automatically so I had to reconfigure the php.ini
- I encountered some technical issues because there was a corrupt file in my mysql/data path in file explorer
- My api.php file won't get recognized by laravel, and I am not able to add todo, add data in database. 

Solution: 
- I recreated another framework in another folder, but first I configured the php.ini and my.ini so that it will zip the files.
- I cleaned the data folder, removed the corrupted files after scanning in command prompt.
- I added the directory of my route in bootstrap folder on app.php file. 
