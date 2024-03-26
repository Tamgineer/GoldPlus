<script>
    definePageMeta({
        layout: "none",
    });
</script>

<template>
    <!--h-screen flex items-center justify-center-->
    <div class="p-1 font-body flex items-center justify-center">
        <div class="max-w-xl min-w-80 h-80 border-2 m-2 p-2 border-primary text-primary">
            <div class="flex flex-col mt-5">
                <!--title-->
                <div class="text-4xl font-bold">Sign in</div>
                <!--username-->
                <div class="flex flex-row my-2">
                    <p>Username</p>
                    <input type="text" class="bg-gray-600 mx-1">
                </div>
                <!--password-->
                <div class="flex flex-row my-2">
                    <p>Password</p>
                    <input type="password" class="bg-gray-600 mx-1">
                </div>
                <!--buttons-->
                <button class="w-fit bg-secondary m-1 p-1 rounded-md"><p class="text-black text-sm">Sign in</p></button>
                <button class="my-1">
                <div class="bg-googleBlue flex flex-row w-fit mx-1 border-1 border-googleBlue">
                    <img src="/google.jpg" class="w-8 h-8">
                    <div class="bg-googleBlue text-white font-sans px-2 py-1">sign in with google</div>
                </div>
            </button>
 
            </div>
           
        </div>
    </div>
</template>