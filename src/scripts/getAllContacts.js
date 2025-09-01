import { readContacts } from "../utils/readContacts.js";

export const getAllContacts = async () => {
    const contact = await readContacts();
    return contact;
};

console.log(await getAllContacts());
