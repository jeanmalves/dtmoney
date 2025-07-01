import * as Dialog from "@radix-ui/react-dialog";
import { CloseButton, Content, Overlay } from './styles'
import { XIcon } from "@phosphor-icons/react";

export function NewTransactionModal() {
  return (
    <Dialog.Portal>
      <Overlay />

      <Content>
        <Dialog.Title>Nova Transação</Dialog.Title>
        <CloseButton>
          <XIcon />
        </CloseButton>

        <form action="">
          <input type="text" placeholder="descrição" required />
          <input type="number" placeholder="preço" required />
          <input type="text" placeholder="categoria" required />

          <button type="submit">Cadastrar</button>
        </form>
      </Content>

    </Dialog.Portal>
  )
}