# Contratos e medições BE

App de contratos de obra, aditivos, medições e espelho de apropriação no UAU, com exportação em Excel (padrão de nomenclatura e IDV).

- `index.html`, `estilo.css`, `app.js`: tela e regras (boletim, saldo, espelho, Excel).
- `banco.js`: base compartilhada no Firestore do projeto `modelo-obra-uau` (coleção `contratos` e documento `config/base`).
- `fontes/`: N27.
- Deploy: todo push na `main` publica no Firebase Hosting (`.github/workflows/deploy.yml`).
  Precisa do secret `FIREBASE_SERVICE_ACCOUNT_MODELO_OBRA_UAU` no repositório.
- `firestore.rules`: regras de teste (abertas). Colar no console do Firestore.
