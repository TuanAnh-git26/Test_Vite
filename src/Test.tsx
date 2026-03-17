const Test = () => {
    const names = ["React", "Javascript", "HTML/CSS"];
    return (
        <>
            <ul>
                {names.map((item) => (<li key ={item}>{item}</li>))}
            </ul>
        </>
    )
}

export default Test;