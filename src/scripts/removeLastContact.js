import { readContacts } from "../utils/readContacts.js";
import { writeContacts } from "../utils/writeContacts.js";
import { countContacts } from "./countContacts.js";

export const removeLastContact = async () => { 
    const contacts = await readContacts();
    const countTask = await countContacts() - 1;

    if (contacts.length === 0) {
        console.log(`sar you need contacts for this`);
        return null;
    }

    const [spliceContact] = contacts.splice(countTask, 1);
    await writeContacts(contacts);
    return spliceContact;
};

removeLastContact();
