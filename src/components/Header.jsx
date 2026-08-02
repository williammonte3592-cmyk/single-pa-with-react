function Header({title}){
    return (
        <header className="bg-blue-500 text-white p-1rem  text-center p-2rem ">
            <h1 className="m-[0] text-4xl">{title}</h1>
            <p className=" mt-[0.5rem] opacity-[0.9]"></p>
        </header>
    )
}
export default Header;