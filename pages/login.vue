<script>
    definePageMeta({
        layout: "none",
    });
</script>

<template>
    <!--h-screen flex items-center justify-center-->
    <div class="p-1">
        <div class="max-w-2xl min-w-80 h-80 border-2 border-primary text-primary">
            <div class="text-4xl">Sign in</div>
            <button class="w-fit h-6">Sign in</button>
            <div class="bg-googleBlue flex flex-row w-fit mx-1 border-1 border-googleBlue">
                <img src="/google.jpg" class="w-8 h-8">
                <div class="bg-googleBlue text-white font-sans px-2 py-1">sign in with google</div>
            </div>
        </div>
    </div>
</template>