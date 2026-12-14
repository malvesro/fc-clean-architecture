# FC Clean Architecture

Projeto TypeScript com Clean Architecture, casos de uso e adaptadores Sequelize.

## Requisitos

- Node.js
- npm

## Instalação

```bash
npm install
```

## Testes

Execute a suíte completa com verificação de tipos antes do Jest:

```bash
npm test
```

Os testes de integração usam SQLite em memória (`:memory:`), portanto não é necessário configurar ou iniciar um banco de dados externo. Os arquivos de teste de cada Use Case são:

| Use Case | Teste de unidade | Teste de integração |
| --- | --- | --- |
| Create | `src/usecase/product/create/create.product.unit.spec.ts` | `src/usecase/product/create/create.product.integration.spec.ts` |
| Find | `src/usecase/product/find/find.product.unit.spec.ts` | `src/usecase/product/find/find.product.integration.spec.ts` |
| List | `src/usecase/product/list/list.product.unit.spec.ts` | `src/usecase/product/list/list.product.integration.spec.ts` |
| Update | `src/usecase/product/update/update.product.unit.spec.ts` | `src/usecase/product/update/update.product.integration.spec.ts` |

Os testes unitários validam a lógica com o repositório mockado; os testes de integração validam o fluxo com Sequelize e SQLite. Execute todos os testes de `Product` com:

```bash
npx jest src/usecase/product --runInBand
```

Para executar um teste específico, informe o caminho do arquivo, por exemplo:

```bash
npx jest src/usecase/product/update/update.product.integration.spec.ts --runInBand
```
