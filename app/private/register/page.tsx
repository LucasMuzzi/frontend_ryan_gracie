import { getClients } from "@/app/api/data/RyanGracieAPI";
import { columns, Client } from "./columns";
import { DataTable } from "./data-table";
import { Button } from "@/components/ui/button";
import { RegisterModal } from "./modal";

async function getData(): Promise<Client[]> {
  const data = await getClients();

  if (!data) {
    return [];
  }

  return data.map((item: Client) => ({
    _id: item._id,
    full_name: item.full_name,
    contact_number: item.contact_number,
    color_belt: item.color_belt,
    active: item.active,
    created_at: item.created_at,
  }));
}

export default async function RegisterPage() {
  const data = await getData();

  return (
    <>
      <div className="container mx-auto">
        <RegisterModal />
      </div>
      <div className="container mx-auto py-10">
        <DataTable columns={columns} data={data} />
      </div>
    </>
  );
}
