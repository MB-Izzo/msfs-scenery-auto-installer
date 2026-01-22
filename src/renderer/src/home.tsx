import { useEffect, useState } from "react"

function Home(): React.JSX.Element {
    const [folders, setFolders] = useState([])
    const listFolders = async () => {
        const list = await window.folderApi.listFolders()
        setFolders(list)
        console.log('font end list folder')
    }

    useEffect(() => {
        console.log('in useeffect')
        listFolders()
    },[])

    return (
        <div>
            <p>Hello</p>
            {folders && folders.map(f => (
                <p>{f}</p>   
            ))}
        </div>
    )
}

export default Home
