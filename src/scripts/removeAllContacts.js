import { writeContacts } from "../utils/writeContacts.js";
import { countContacts } from "./countContacts.js";

export const removeAllContacts = async () => {
    const contactTotal = await countContacts();
    if (contactTotal === 0) {
        console.log("no array sorri sar");
        return null;
    }
    await writeContacts([]);
};

removeAllContacts();
