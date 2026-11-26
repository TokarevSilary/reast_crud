const updateCards = (setCards: React.Dispatch<React.SetStateAction<any[]>>) => {
    return fetch('http://localhost:7070/notes',
  {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json'
    }
  }
  )
  .then(response => response.json())
  .then(data => {
    console.log(data);
    setCards(data)
  })

  };

  export default updateCards;