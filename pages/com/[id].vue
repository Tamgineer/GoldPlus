<script setup>

    const CommunityName = useRoute().params.id;

</script>

<template>
    <div>Welcome to {{ CommunityName }}</div>
</template>