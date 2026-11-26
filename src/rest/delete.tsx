const deleteCard = (id: number, callback: () => void) => {
    return fetch(`http://localhost:7070/notes/${id}`,
  {
    method: 'DELETE',
    headers: {
      'Content-Type': 'application/json'
    }
  }
  )
  .then(response => response.status)
  .then(status => {
    if (status === 204) {
        console.log(`Note with id ${id} deleted successfully.`);
        callback();
    }
  })
  };

  export default deleteCard;