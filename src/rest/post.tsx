const postCards = (content: string) => {
return fetch('http://localhost:7070/notes',
{
method: 'POST',
headers: {
    'Content-Type': 'application/json'
},
body: JSON.stringify({ content })
}
)
.then(response => response.status);
};

export default postCards;