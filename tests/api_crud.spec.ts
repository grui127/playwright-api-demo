import { test, expect } from '@playwright/test';

test.describe('Suite de Pruebas de Regresión - API CRUD', () => {

  let creadoId: number;

  test('1. POST - Crear un nuevo recurso y validar contrato de datos', async ({ request }) => {
    const response = await request.post('/posts', {
      data: {
        title: 'Prueba E2E Gastón',
        body: 'Automatización de Alto Rendimiento',
        userId: 1,
      }
    });

    // Validamos código de éxito de creación (201 Created)
    expect(response.status()).toBe(201);

    const body = await response.json();
    
    // VALIDACIÓN DE CONTRATO (Tipos de datos)
    expect(typeof body.title).toBe('string');
    expect(typeof body.id).toBe('number');
    expect(body.title).toBe('Prueba E2E Gastón');

    // Guardamos el ID que nos dio el servidor para usarlo en los siguientes tests
    creadoId = body.id;
  });

  test('2. PUT - Actualizar recurso existente', async ({ request }) => {
    // Simulamos pegarle al ID creado (en JSONPlaceholder usamos /posts/1 ya que los IDs nuevos son ficticios)
    const response = await request.put('/posts/1', {
      data: {
        id: 1,
        title: 'Título Modificado por QA',
        body: 'Actualización validada',
        userId: 1,
      }
    });

    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body.title).toBe('Título Modificado por QA');
  });

  test('3. DELETE - Eliminar recurso y verificar remoción', async ({ request }) => {
    const response = await request.delete('/posts/1');
    
    // El estándar para borrado exitoso suele ser 200 OK o 204 No Content
    expect(response.status()).toBe(200);
  });
});