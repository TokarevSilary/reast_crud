import { useEffect, useState } from 'react'
import NotesList from './components/NotesList';
import NoteForm from './components/NotesForm';
import postCards from './rest/post';
import updateCards from './rest/update';

function App() {
  const [cards, setCards] = useState<Array<{ id: number; content: string }>>([]);

  const deleteCard = (id: number) => {
  fetch(`http://localhost:7070/notes/${id}`, {
  method: 'DELETE',
  }).then(response => {
    if (response.ok) {
      updateCards(setCards);
    } else {
      console.log('Error deleting note');
    }
  });
};

  useEffect(() => {
    updateCards(setCards);
  }, []);

  const onSbmitCallback = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const content = (formData.get('content') as string).trim();

    if (!content) return;
    postCards(content).then((response) => response === 204 ?
     updateCards(setCards) : 
     console.log('Error posting note'));
    e.currentTarget.reset();
  }

  return (
    <div className="crud-body">
      <header className="crud-header">
        <h1>Notes</h1>
        <button onClick={() => updateCards(setCards)} className="btn-refresh">↻</button>
      </header>
      <NotesList posts={cards} onDelete={deleteCard} />
      <NoteForm onSbmitCallback={onSbmitCallback} />
    </div>
  )
}

export default App
