function UserCard({name , age}) {
    return (
        <>
            <h1>UserCard</h1>
            <h2>{name}</h2>
            <h2>{age}</h2>

        </>
    );
}
export default UserCard;

// Props destructuring is a JavaScript feature that lets us extract properties from the props object, 
// making the code shorter and more readable.