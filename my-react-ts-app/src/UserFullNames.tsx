// import React from "react";

const UserFullNames = () => {
    const users = [
        {id : 1, fisrtName: "An", lastName:"Nguyen Van"},
        {id : 2, fisrtName: "An", lastName:"Nguyen Hoai"},
        {id : 3, fisrtName: "Anh", lastName:"Trinh Tuan"},
    ];

    return (
        <div>
            <h3>Danh sach thanh vien</h3>
            {

            }
            {users.map((user) => (
                <p key={user.id}>
                    Full Name : {user.fisrtName} {user.lastName}
                </p>
            ))}
        </div>
    );
};

export default UserFullNames;