# Runbook de Implantação e Operação — Delivery Baiano (`v1.1.0`)

Este documento descreve os procedimentos operacionais padrão para implantação, monitoramento de saúde, backup e restauração de dados da aplicação **Delivery Baiano**.

## 1. Pré-requisitos e Configuração do Ambiente

Antes de iniciar ou atualizar a aplicação, garanta que o ambiente possui:
* **Node.js** instalado (versão LTS recomendada).
* **Acesso ao Supabase** (URL e chaves da API).
* **Variáveis de Ambiente (`.env`):** O arquivo `.env` deve estar configurado na raiz do projeto com as credenciais do Supabase.
  * *Nota de Segurança:* Nunca envie o arquivo `.env` para o repositório no GitHub.


## 2. Procedimento de Implantação (Deploy)

1. Baixe a versão mais recente do repositório na branch `main` (ou utilize a tag `v1.1.0`):
   ```bash
   git pull origin main
