import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { listarClientes, criarCliente, atualizarCliente, removerCliente } from '../../api/clientes';
import { ApiError } from '../../api/client';
import type { Cliente } from '../../api/types';
import type { ClienteInput } from '../../api/clientes';

const CLIENTE_VAZIO: ClienteInput = { nome: '', email: '', celular: '', cidade: '' };

export default function AdminClientes() {
  const [clientes, setClientes] = useState<Cliente[]>([]);
  const [form, setForm] = useState<ClienteInput>(CLIENTE_VAZIO);
  const [editandoId, setEditandoId] = useState<number | null>(null);
  const [erro, setErro] = useState<string | null>(null);
  const [carregando, setCarregando] = useState(true);

  function carregar() {
    setCarregando(true);
    listarClientes()
      .then(({ clientes }) => setClientes(clientes))
      .catch((err) => setErro(err instanceof ApiError ? err.message : 'Não foi possível carregar os clientes.'))
      .finally(() => setCarregando(false));
  }

  useEffect(carregar, []);

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setErro(null);
    try {
      if (editandoId) {
        await atualizarCliente(editandoId, form);
      } else {
        await criarCliente(form);
      }
      setForm(CLIENTE_VAZIO);
      setEditandoId(null);
      carregar();
    } catch (err) {
      setErro(err instanceof ApiError ? err.message : 'Não foi possível salvar o cliente.');
    }
  }

  function editar(cliente: Cliente) {
    setEditandoId(cliente.id);
    setForm({
      nome: cliente.nome,
      email: cliente.email,
      celular: cliente.celular ?? '',
      cidade: cliente.cidade ?? '',
    });
  }

  async function excluir(id: number) {
    setErro(null);
    try {
      await removerCliente(id);
      carregar();
    } catch (err) {
      setErro(err instanceof ApiError ? err.message : 'Não foi possível excluir o cliente.');
    }
  }

  return (
    <div>
      <Card>
        <div className="page-header">
          <h1>{editandoId ? 'Editar Cliente' : 'Novo Cliente'}</h1>
        </div>
        <form onSubmit={handleSubmit}>
          <label htmlFor="nome">Nome</label>
          <input id="nome" required value={form.nome} onChange={(e) => setForm({ ...form, nome: e.target.value })} />

          <label htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            required
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />

          <label htmlFor="celular">Celular</label>
          <input id="celular" value={form.celular} onChange={(e) => setForm({ ...form, celular: e.target.value })} />

          <label htmlFor="cidade">Cidade</label>
          <input id="cidade" value={form.cidade} onChange={(e) => setForm({ ...form, cidade: e.target.value })} />

          {erro && <p className="form-error">{erro}</p>}

          <div style={{ display: 'flex', gap: 'var(--space-3)' }}>
            <Button type="submit">{editandoId ? 'Salvar alterações' : 'Adicionar cliente'}</Button>
            {editandoId && (
              <Button
                type="button"
                variant="secondary"
                onClick={() => {
                  setEditandoId(null);
                  setForm(CLIENTE_VAZIO);
                }}
              >
                Cancelar
              </Button>
            )}
          </div>
        </form>
      </Card>

      <Card style={{ marginTop: 'var(--space-4)' }}>
        <h2>Clientes cadastrados</h2>
        {carregando && <p>Carregando…</p>}
        {!carregando && !clientes.length && <p>Nenhum cliente cadastrado.</p>}
        {!!clientes.length && (
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ textAlign: 'left', borderBottom: '1px solid var(--color-glass-border)' }}>
                  <th style={{ padding: 'var(--space-2)' }}>Nome</th>
                  <th style={{ padding: 'var(--space-2)' }}>Email</th>
                  <th style={{ padding: 'var(--space-2)' }}>Cidade</th>
                  <th style={{ padding: 'var(--space-2)' }}></th>
                </tr>
              </thead>
              <tbody>
                {clientes.map((cliente) => (
                  <tr key={cliente.id} style={{ borderBottom: '1px solid var(--color-glass-border)' }}>
                    <td style={{ padding: 'var(--space-2)' }}>{cliente.nome}</td>
                    <td style={{ padding: 'var(--space-2)' }}>{cliente.email}</td>
                    <td style={{ padding: 'var(--space-2)' }}>{cliente.cidade}</td>
                    <td style={{ padding: 'var(--space-2)', display: 'flex', gap: 'var(--space-2)' }}>
                      <Button variant="secondary" onClick={() => editar(cliente)}>
                        Editar
                      </Button>
                      <Button variant="danger" onClick={() => excluir(cliente.id)}>
                        Excluir
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </div>
  );
}
