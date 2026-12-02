const printMembers = () => {
    let num = 1;
    for (const member of memebers) {
        const state = member.paid ? "maksettu" : "maksamatta";
        console.log(`${num}.${member.firstName} ${member.lastName} (${member.city}) - ${state}`);
        num++;
    }
};

printMembers();
//kommentti
const countMembers = () => {

    const findByCity = (city) => {
        const result = [];
        for (const member of memebers) {
            if (member.city === city) result.push(member);
        }
        return result;
    };

    console.log("Jäseniä yhteensä:", countMembers());
    console.log("Oulussa:", findByCity("Oulu"));
}