import { useEffect, useState } from "react";
import { api } from "../services/api";

type TenantUsage = {
  writes: number;
  reads: number;
};

type DashboardStats = {
  tenants: number;
  totalWrites: number;
  totalReads: number;
  tenantUsage: Record<string, TenantUsage>;
};

export default function Dashboard() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get("/admin/dashboard")
      .then((res) => {
        setStats(res.data);
      })
      .catch((err) => {
        console.error("Failed to load dashboard:", err);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <h2>Loading Dashboard...</h2>;
  }

  if (!stats) {
    return <h2>No data available</h2>;
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>🚀 Universal Data Safety Layer</h1>

      <div
        style={{
          display: "flex",
          gap: "20px",
          marginTop: "20px",
          marginBottom: "30px",
        }}
      >
        <div
          style={{
            border: "1px solid #ccc",
            padding: "20px",
            borderRadius: "10px",
            minWidth: "180px",
          }}
        >
          <h3>Tenants</h3>
          <h2>{stats.tenants}</h2>
        </div>

        <div
          style={{
            border: "1px solid #ccc",
            padding: "20px",
            borderRadius: "10px",
            minWidth: "180px",
          }}
        >
          <h3>Total Writes</h3>
          <h2>{stats.totalWrites}</h2>
        </div>

        <div
          style={{
            border: "1px solid #ccc",
            padding: "20px",
            borderRadius: "10px",
            minWidth: "180px",
          }}
        >
          <h3>Total Reads</h3>
          <h2>{stats.totalReads}</h2>
        </div>
      </div>

      <h2>Tenant Usage</h2>

      <table
        style={{
          borderCollapse: "collapse",
          width: "100%",
        }}
      >
        <thead>
          <tr>
            <th
              style={{
                border: "1px solid #ccc",
                padding: "10px",
              }}
            >
              Tenant
            </th>

            <th
              style={{
                border: "1px solid #ccc",
                padding: "10px",
              }}
            >
              Writes
            </th>

            <th
              style={{
                border: "1px solid #ccc",
                padding: "10px",
              }}
            >
              Reads
            </th>
          </tr>
        </thead>

        <tbody>
          {Object.entries(stats.tenantUsage).map(
            ([tenant, usage]) => (
              <tr key={tenant}>
                <td
                  style={{
                    border: "1px solid #ccc",
                    padding: "10px",
                  }}
                >
                  {tenant}
                </td>

                <td
                  style={{
                    border: "1px solid #ccc",
                    padding: "10px",
                  }}
                >
                  {usage.writes}
                </td>

                <td
                  style={{
                    border: "1px solid #ccc",
                    padding: "10px",
                  }}
                >
                  {usage.reads}
                </td>
              </tr>
            )
          )}
        </tbody>
      </table>
    </div>
  );
}