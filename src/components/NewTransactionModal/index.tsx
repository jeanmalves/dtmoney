import * as Dialog from "@radix-ui/react-dialog";
import { CloseButton, Content, Overlay, TransactionType, TransactionTypeButton } from './styles'
import { ArrowCircleDownIcon, ArrowCircleUpIcon, XIcon } from "@phosphor-icons/react";
import * as z from 'zod';
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useContext, useEffect, useState } from "react";
import { TransactionsContext } from "../../contexts/TransactionsContext";
import { Select as CustomSelect } from '../Select';
import { api } from "../../lib/axios";
import { MoneyInput } from "../MoneyInput";

interface SelectOption {
  value: number;
  label: string;
}

interface Category {
  id: number;
  name: string;
}

interface CategoriesResponse {
  categories: Category[];
}

const categorySchema = z.object({
  value: z.number(),
  label: z.string(),
});

const newTransactionFormSchema = z.object({
  description: z.string(),
  price: z.number(),
  category: categorySchema,
  type: z.enum(['income', 'outcome'])
});

type NewTransactionformInputs = z.infer<typeof newTransactionFormSchema>;

export function NewTransactionModal() {
  const { createTransaction } = useContext(TransactionsContext);
  const [categoryOptions, setCategoryOptions] = useState<SelectOption[]>([]);
  const {
    register,
    handleSubmit,
    formState: {
      isSubmitting,
      isSubmitSuccessful
    },
    control,
    reset
  } = useForm<NewTransactionformInputs>({
    resolver: zodResolver(newTransactionFormSchema),
    defaultValues: {
      category: undefined,
      price: undefined,
      type: undefined,
      description: ''
    }
  })

  async function handleCreateNewTransaction(data: NewTransactionformInputs) {
    const { description, category, price, type } = data;

    const categoryData = {
      id: category.value,
      name: category.label
    }
    await createTransaction({
      description,
      category: categoryData,
      price,
      type,
    })
  }

  function handleCloseModal() {
    reset();
  }

  useEffect(() => {
    async function fetchCategories() {
      const response = await api.get<CategoriesResponse>('/categories')

      const categories = response.data.categories.map((category: Category) => ({
        value: category.id,
        label: category.name
      }));

      setCategoryOptions(categories);
    }

    fetchCategories();
  }, [])

  useEffect(() => {
    reset()
  }, [isSubmitSuccessful, reset])

  return (
    <Dialog.Portal>
      <Overlay />

      <Content>
        <Dialog.Title>Nova Transação</Dialog.Title>
        <CloseButton onClick={() => handleCloseModal()}>
          <XIcon />
        </CloseButton>

        <form onSubmit={handleSubmit(handleCreateNewTransaction)}>
          <input
            type="text"
            placeholder="descrição"
            required
            {...register('description')}
          />

          <Controller
            control={control}
            name="price"
            render={({ field }) => (
              <MoneyInput
                value={field.value ?? ""}
                onChange={field.onChange}
                placeholder="R$ 0,00"
              />
            )}
          />

          <Controller
            control={control}
            name="category"
            render={({ field }) => (
              <CustomSelect
                value={field.value ?? null}
                placeholder='Escolha uma categoria'
                options={categoryOptions}
                onSelectedOption={(selectedCategory) => field.onChange(selectedCategory)}
                noOptionsFoundMessage={'Categoria não encontrada.'}
              />
            )
            }
          />

          <Controller
            control={control}
            name="type"
            render={({ field }) => {
              return (
                <TransactionType onValueChange={field.onChange}>
                  <TransactionTypeButton variant="income" value="income" >
                    <ArrowCircleUpIcon size={24} />
                    Entrada
                  </TransactionTypeButton>
                  <TransactionTypeButton variant="outcome" value="outcome">
                    <ArrowCircleDownIcon size={24} />
                    Saída
                  </TransactionTypeButton>
                </TransactionType>
              )
            }}
          />

          <button type="submit" disabled={isSubmitting}>Cadastrar</button>
        </form>
      </Content>

    </Dialog.Portal>
  )
}