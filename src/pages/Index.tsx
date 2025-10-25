import { useState } from "react";
import { Search, Users } from "lucide-react";
import { Input } from "@/components/ui/input";
import ContactCard, { Contact } from "@/components/ContactCard";
import AddContactDialog from "@/components/AddContactDialog";
import { toast } from "@/hooks/use-toast";

const INITIAL_CONTACTS: Contact[] = [
  {
    id: "1",
    name: "Sarah Johnson",
    phone: "+1 (555) 234-5678",
    email: "sarah.johnson@example.com",
  },
  {
    id: "2",
    name: "Michael Chen",
    phone: "+1 (555) 345-6789",
    email: "michael.chen@example.com",
  },
  {
    id: "3",
    name: "Emily Rodriguez",
    phone: "+1 (555) 456-7890",
    email: "emily.rodriguez@example.com",
  },
  {
    id: "4",
    name: "David Kim",
    phone: "+1 (555) 567-8901",
    email: "david.kim@example.com",
  },
  {
    id: "5",
    name: "Jessica Martinez",
    phone: "+1 (555) 678-9012",
    email: "jessica.martinez@example.com",
  },
  {
    id: "6",
    name: "Robert Taylor",
    phone: "+1 (555) 789-0123",
    email: "robert.taylor@example.com",
  },
];

const Index = () => {
  const [contacts, setContacts] = useState<Contact[]>(INITIAL_CONTACTS);
  const [searchQuery, setSearchQuery] = useState("");

  const filteredContacts = contacts.filter((contact) =>
    contact.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleAddContact = (newContact: Omit<Contact, "id">) => {
    const contact: Contact = {
      ...newContact,
      id: Date.now().toString(),
    };
    setContacts([contact, ...contacts]);
  };

  const handleDeleteContact = (id: string) => {
    setContacts(contacts.filter((c) => c.id !== id));
    toast({
      title: "Contact deleted",
      description: "The contact has been removed from your list",
    });
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-gradient-to-r from-primary to-accent text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex items-center gap-3 mb-2">
            <Users className="w-10 h-10" />
            <h1 className="text-4xl font-bold">Contact List</h1>
          </div>
          <p className="text-white/90 text-lg">
            Manage your contacts with ease
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search and Add Section */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
            <Input
              type="text"
              placeholder="Search contacts by name..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 h-12 bg-card shadow-sm border-border/50 focus:border-primary/50"
            />
          </div>
          <AddContactDialog onAddContact={handleAddContact} />
        </div>

        {/* Stats */}
        <div className="mb-6 text-sm text-muted-foreground">
          {searchQuery ? (
            <p>
              Found {filteredContacts.length} contact
              {filteredContacts.length !== 1 ? "s" : ""} matching "{searchQuery}"
            </p>
          ) : (
            <p>
              Total contacts: {contacts.length}
            </p>
          )}
        </div>

        {/* Contact List */}
        {filteredContacts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredContacts.map((contact) => (
              <ContactCard
                key={contact.id}
                contact={contact}
                onDelete={handleDeleteContact}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-muted mb-4">
              <Users className="w-10 h-10 text-muted-foreground" />
            </div>
            <h3 className="text-xl font-semibold text-foreground mb-2">
              {searchQuery ? "No contacts found" : "No contacts yet"}
            </h3>
            <p className="text-muted-foreground mb-6">
              {searchQuery
                ? `No contacts match "${searchQuery}"`
                : "Get started by adding your first contact"}
            </p>
            {!searchQuery && <AddContactDialog onAddContact={handleAddContact} />}
          </div>
        )}
      </main>
    </div>
  );
};

export default Index;
