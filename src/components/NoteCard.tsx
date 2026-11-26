
function NotesCard({ post, onDelete }: { post: { id: number; content: string }; onDelete: (id: number) => void }) {
    return (
        <div className="message">
            <p>
                {post.content}
            </p>

            <button className="close-btn" onClick={() => onDelete(post.id)}>
                ×
            </button>
        </div>
    );
}

export default NotesCard;