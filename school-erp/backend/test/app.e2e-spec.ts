import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { App } from 'supertest/types';
import { AppModule } from './../src/app.module';

describe('AppController (e2e)', () => {
  let app: INestApplication<App>;

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    app.setGlobalPrefix('api');
    await app.init();
  });

  it('/api/info (GET)', () => {
    return request(app.getHttpServer())
      .get('/api/info')
      .expect(200)
      .expect(({ body }) => {
        expect(body.architecture).toBe('Single-school deployment');
      });
  });

  it('/api/school/dashboard (GET)', () => {
    return request(app.getHttpServer())
      .get('/api/school/dashboard')
      .expect(200)
      .expect(({ body }) => {
        expect(body.profile.name).toBe('Sunrise Public School');
        expect(body.stats.students).toBeGreaterThan(0);
      });
  });

  afterEach(async () => {
    await app.close();
  });
});
