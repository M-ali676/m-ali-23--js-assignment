document.addEventListener('DOMContentLoaded' , () => {
    const postButton = document.getElementById('postButton');
    const postContent = document.getElementById('postContent');

    postButton.addEventListener('click', () => {
        const content = postContent.value.trim();

        if (content) {
            console.log('New post:' , content);
            alert('Post submitted: ' + content);
            postContent.value = '';
        } else {
            alert('Please write something before posting!');
        }
    });
});
