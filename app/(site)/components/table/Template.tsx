import { columns, Payment } from "./data-table/columns";
import { DataTable } from "./data-table/DataTable";

async function getData(): Promise<Payment[]> {
  // Fetch data from your API here.
  return [
    {
      id: "728ed52f",
      status: "pending",
      email: "m@example.com",
      amount: 100,
      actions: "kjfd"
    },
    {
      id: "sfffe332",
      status: "success",
      email: "d@example.com",
      amount: 150,
      actions: "ges3w"
    },
    {
      id: "33rffw2",
      status: "success",
      email: "d@example.com",
      amount: 340,
      actions: "ges3w"
    },
    {
      id: "464sfdsf2",
      status: "success",
      email: "d@example.com",
      amount: 230,
      actions: "ges3w"
    },
    {
      id: "464sfdsf2",
      status: "success",
      email: "d@example.com",
      amount: 230,
      actions: "ges3w"
    },
    {
      id: "464sfdsf2",
      status: "success",
      email: "d@example.com",
      amount: 230,
      actions: "ges3w"
    },
    {
      id: "464sfdsf2",
      status: "success",
      email: "d@example.com",
      amount: 230,
      actions: "ges3w"
    },
    {
      id: "464sfdsf2",
      status: "success",
      email: "d@example.com",
      amount: 230,
      actions: "ges3w"
    },
    {
      id: "464sfdsf2",
      status: "success",
      email: "d@example.com",
      amount: 230,
      actions: "ges3w"
    },
    {
      id: "464sfdsf2",
      status: "success",
      email: "d@example.com",
      amount: 230,
      actions: "ges3w"
    },
    {
      id: "464sfdsf2",
      status: "success",
      email: "d@example.com",
      amount: 230,
      actions: "ges3w"
    },
    {
      id: "464sfdsf2",
      status: "success",
      email: "d@example.com",
      amount: 230,
      actions: "ges3w"
    },
    // ...
  ];
}

export default async function DemoPage() {
  const data = await getData();

  return (
    <main className="pt-[200px]">
      <section>
        <div className="container">
          <h2 className="text-4xl">Table</h2>
          <br />
          <br />
          <DataTable columns={columns} data={data} />
        </div>
      </section>
    </main>
  );
}
