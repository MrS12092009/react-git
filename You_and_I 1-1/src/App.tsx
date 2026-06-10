export default function App() {
const equipments = [
  { id: 1, name: 'MacBook Pro',     status: 'available'   },
  { id: 2, name: 'iPad Air',        status: 'borrowed'    },
  { id: 3, name: 'Projector Epson', status: 'maintenance' },
];
const badgeColor: Record<string, string> = {
  available: ""
}

return (
    <div>
      {equipments.map((item) => {
        return (
        <div key={item.id}>
          <p>name : {item.name}</p>
          <p> status : {item.status}</p>
          <hr />
        </div>
        );
      })}
    </div>
  )
}