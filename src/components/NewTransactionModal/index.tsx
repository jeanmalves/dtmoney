import * as Dialog from "@radix-ui/react-dialog";
import { CloseButton, Content, Overlay, TransactionType, TransactionTypeButton } from './styles'
import { ArrowCircleDownIcon, ArrowCircleUpIcon, XIcon } from "@phosphor-icons/react";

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

          <TransactionType>
            <TransactionTypeButton variant="income" value="income" >
              <ArrowCircleUpIcon size={24} />
              Entrada
            </TransactionTypeButton>
            <TransactionTypeButton variant="outcome" value="outcome">
              <ArrowCircleDownIcon size={24} />
              Saída
            </TransactionTypeButton>
          </TransactionType>

          <button type="submit">Cadastrar</button>
        </form>
      </Content>

    </Dialog.Portal>
  )
}