// import './App.css'
// import CategoryList from "./CategoryList.tsx";
// // import Test from "./Test.tsx";
// // import UserFullNames from "./UserFullNames.tsx";
// // import ProductPricing from "./ProductPricing.tsx";
// // import PetList from "./PetList.tsx";
// // import SmartphoneStore from "./SmartphoneStore.tsx";
//
// const App = () => {
//
//   return (
//       <>
//         {/*<Test></Test>*/}
//         {/*<UserFullNames></UserFullNames>*/}
//         {/*<ProductPricing></ProductPricing>*/}
//         {/*<PetList></PetList>*/}
//         {/*<SmartphoneStore></SmartphoneStore>*/}
//         <CategoryList></CategoryList>
//       </>
//   )
// }

import { useState, useEffect } from 'react';

interface User {
    id: number;
    name: string;
    email: string;
}

function App() {

    const [users, setUsers] = useState<User[]>([]);
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    const fetchUsers = () => {
        setIsLoading(true);
        setError(null);

        const xhr = new XMLHttpRequest();

        xhr.open('GET', 'https://jsonplaceholder.typicode.com/users', true);

        xhr.onreadystatechange =  ()=> {
            if (xhr.readyState === 4 && xhr.status === 200) {
                try {
                    const data = JSON.parse(xhr.responseText);
                    setUsers(data);
                    setError(null);
                } catch (e) {
                    setError("Lỗi định dạng dữ liệu từ Server");
                }
            } else {
                setError("Lỗi từ Server không thể kết nối tới API");
            }
            setIsLoading(false);
        };

        // xhr.onerror = function () {
        //     setError("Lỗi kết nối mạng. Không thể gọi API.");
        //     setIsLoading(false);
        // };

        xhr.send();
    };

    useEffect(() => {

        fetchUsers();
    }, []);

    return (
        <div style={{ padding: '20px' }}>
            <h1>Danh sách người dùng (React + TS)</h1>


            {isLoading && <p>Đang tải dữ liệu...</p>}

            {error && <p style={{ color: 'red' }}>Lỗi: {error}</p>}

            {!isLoading && !error && (
                <ul style={{ listStyle: 'none', padding: 0 }}>
                    {users.map((user) => (
                        <li
                            key={user.id}
                            style={{
                                border: '1px solid #ccc',
                                margin: '10px 0',
                                padding: '10px',
                                borderRadius: '8px'
                            }}
                        >
                            <strong>{user.name}</strong> - {user.email}
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}

export default App;
