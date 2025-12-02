"use client";

import api from "@/app/lib/api";
import ClientForm from "@/components/admin/ClientForm";

import { Edit, Plus, Trash2 } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";

export default function ClientsPage() {
  const [clients, setClients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingClient, setEditingClient] = useState(null);

  useEffect(() => {
    fetchClients();
  }, []);

  const fetchClients = async () => {
    try {
      const response = await api.get("/clients");
      setClients(response.data);
    } catch (error) {
      console.error("Failed to fetch clients:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure?")) return;
    try {
      await api.delete(`/clients/${id}`);
      fetchClients();
    } catch (error) {
      console.error("Failed to delete client:", error);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[--color-primary-500]"></div>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-2">
            Clients
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Manage your clients
          </p>
        </div>
        <button
          onClick={() => setShowForm(true)}
          className="btn-primary flex items-center gap-2"
        >
          <Plus size={20} />
          Add Client
        </button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {clients.map((client: any) => (
          <div key={client._id} className="card p-6 text-center">
            {client.logoUrl && (
              <Image
                width={100}
                height={100}
                src={client.logoUrl}
                alt={client.name}
                className="w-full h-24 object-contain mb-4"
              />
            )}

            <h3 className="font-bold mb-4 text-gray-900 dark:text-gray-100">
              {client.name}
            </h3>

            <div className="flex gap-2">
              <button
                onClick={() => {
                  setEditingClient(client);
                  setShowForm(true);
                }}
                className="flex-1 p-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
              >
                <Edit size={16} className="mx-auto" />
              </button>
              <button
                onClick={() => handleDelete(client._id)}
                className="flex-1 p-2 bg-red-500 text-white rounded-lg hover:bg-red-600"
              >
                <Trash2 size={16} className="mx-auto" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {clients.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-600 dark:text-gray-400">No clients yet!</p>
        </div>
      )}

      {showForm && (
        <ClientForm
          client={editingClient}
          onSuccess={() => {
            setShowForm(false);
            setEditingClient(null);
            fetchClients();
          }}
          onCancel={() => {
            setShowForm(false);
            setEditingClient(null);
          }}
        />
      )}
    </div>
  );
}
