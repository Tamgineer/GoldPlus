<template>
    <nav class="navbar-links">
        <div class="logo">
            Gold+
        </div>
        <div class="navbar-links">
            <ul>
                <li><a href="#">Link a</a></li>
                <li><a href="#">Link b</a></li>
                <li><a href="#">Link c</a></li>
                <li><a href="#">Link d</a></li>
            </ul>
        </div>
        
    </nav>
    
</template>

<style>
    nav {
        display: flex;
        position: relative;
        justify-content: space-between;
        align-items: center;
        background-color: #58fff7;
    }    

    li {
        list-style: none;
    }

    .navbar-links ul{
        display: flex;
        margin: 0;
        padding: 0;
    }

    .navbar-links li{
        list-style: none;
    }

    .logo{
        font-size: 2rem;
        font-weight: bold;
        margin: 0 .5rem;
        width: max-content;
    }

    .navbar-links li a{
        display: block;
        text-decoration: none;
        color: black;
        padding: 1rem;
    }

    .navbar-links li a:hover {
        text-decoration: underline;
        text-underline-offset: 0.5rem;
        text-decoration-thickness: 3px;
    }

</style>