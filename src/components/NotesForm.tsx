

function NotesForm({ onSbmitCallback }: { onSbmitCallback: (e: React.FormEvent<HTMLFormElement>) => void }) {
    return (
         <> 
            <h4>New Note</h4>  
            <form className="notes-form" onSubmit={onSbmitCallback}>
                <textarea name="content" placeholder="Write notes here..." required></textarea>
                <button type="submit">➤</button>
            </form>
        </> 
    )
}


export default NotesForm;