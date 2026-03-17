

interface Phone {
    model: string;
    brand: string;
    price: number;
}

const PhoneStore = () => {
    const phones: Phone[] = [
        { brand: "Apple", model: "iPhone 15", price: 1000 },
        { brand: "Samsung", model: "Galaxy S23", price: 900 }
    ];

    return (
        <div>
            {phones.map((phone, index) => (
                <div key={index}>
                    {phone.brand} {phone.model} - Giá: {phone.price} $
                </div>
            ))}
        </div>
    );
};

export default PhoneStore;