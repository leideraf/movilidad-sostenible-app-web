import apiService from './Api';

export type TransporteSostenible = {
  id: number;
  nombre: string;
  puntos: number;
  emision_co2: number;
};

interface ListResponse {
  success: boolean;
  total: number;
  data: TransporteSostenible[];
}

interface MessageResponse {
  success: boolean;
  message: string;
}

class TransporteSostenibleService {
  async crearTransporteSostenible(
    nombre: string,
    puntos: number,
    emision_co2: number
  ): Promise<MessageResponse> {
    return apiService.post('/admin/transporte/crear', {
      nombre,
      puntos,
      emision_co2,
    }) as Promise<MessageResponse>;
  }

  async listarTransportesSostenibles(): Promise<ListResponse> {
    return apiService.get('/admin/transporte/listar') as Promise<ListResponse>;
  }

  async actualizarTransporteSostenible(
    transporteId: number,
    nombre?: string,
    puntos?: number,
    emision_co2?: number
  ): Promise<MessageResponse> {
    return apiService.put(`/admin/transporte/${transporteId}`, {
      nombre,
      puntos,
      emision_co2,
    }) as Promise<MessageResponse>;
  }

  async eliminarTransporteSostenible(transporteId: number): Promise<MessageResponse> {
    return apiService.delete(`/admin/transporte/${transporteId}`) as Promise<MessageResponse>;
  }
}

export default new TransporteSostenibleService();