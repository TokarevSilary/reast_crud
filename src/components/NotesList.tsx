import NotesCard from './NoteCard';

export interface NotesListProps {
  posts: Array<{ id: number; content: string }>;
  onDelete: (id: number) => void;
}

function NotesList({ posts, onDelete }: NotesListProps) {
  return (
            <div className="notes-list">
            {posts.map((post) => {
        return <NotesCard
            key={post.id}
            post={post}
            onDelete={onDelete}
        />
        })}
    </div>
  )
}

export default NotesList;