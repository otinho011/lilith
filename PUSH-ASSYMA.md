# Push com a conta **assymadigital-sketch** (sem apagar outras credenciais)

Neste repositório está ativo:

- `credential.useHttpPath = true` **só aqui**

Assim o Windows/Git guarda **outra credencial** para este caminho no GitHub  
(`assymadigital-sketch/Lilit---Clinica-de-est-tica`) e **não mexe** na credencial do outro projeto.

## Primeiro push nesta pasta

```powershell
cd "c:\Users\alexm\Downloads\Index (1)"
git push -u origin main
```

Na primeira vez: login com **assymadigital-sketch** (ou PAT). Fica salvo **só para este repo**.

## Depois

```powershell
git add -A
git commit -m "sua mensagem"
git push
```

O outro projeto no PC continua usando a credencial dele normalmente.
