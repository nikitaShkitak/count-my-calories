/** @format */
'use client';

import React from 'react';
import * as zod from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm, SubmitHandler, Controller } from 'react-hook-form';
import { Button, Flex, Heading } from '@radix-ui/themes';
import Input from '@/components/Input';

const RegistrationForm = zod.object({
  email: zod.email('Provide valid email'),
  firstName: zod.string(),
  lastName: zod.string().min(10, 'The password length 10 symbols min'),
  password: zod.string(),
});

type FormInputType = zod.infer<typeof RegistrationForm>;

const SignupPage = () => {
  const {
    handleSubmit,
    control,
    formState: { isSubmitting, errors },
  } = useForm<FormInputType>({
    resolver: zodResolver(RegistrationForm),
    defaultValues: {
      email: '',
      firstName: '',
      lastName: '',
      password: '',
    },
  });

  const onSubmit: SubmitHandler<FormInputType> = async (data) => {
    const { email, firstName, lastName, password } = data;

    try {
      const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, firstName, lastName, password }),
      });

      if (!response.ok) {
        throw new Error('Network response was not ok');
      }
    } catch (error) {
      console.error('Registration error', error);
    }
  };

  return (
    <>
      <Heading align={'center'}>Registration form</Heading>
      <form
        onSubmit={(event) => {
          event.preventDefault();
          handleSubmit(onSubmit)();
        }}
      >
        <Flex direction={'column'} gap={'5'} p={'9'}>
          <Controller
            control={control}
            name='email'
            render={({ field }) => (
              <Input<FormInputType>
                field={field}
                error={errors.email}
                textFieldRootProps={{
                  color: 'grass',
                  variant: 'soft',
                  size: '3',
                  placeholder: 'Enter your email',
                }}
              />
            )}
          />

          <Controller
            control={control}
            name='firstName'
            render={({ field }) => (
              <Input<FormInputType>
                field={field}
                error={errors.firstName}
                textFieldRootProps={{
                  color: 'grass',
                  placeholder: 'First name',
                  size: '3',
                  variant: 'soft',
                }}
              />
            )}
          />

          <Controller
            control={control}
            name='lastName'
            render={({ field }) => (
              <Input<FormInputType>
                field={field}
                error={errors.lastName}
                textFieldRootProps={{
                  color: 'grass',
                  placeholder: 'Last name',
                  size: '3',
                  variant: 'soft',
                }}
              />
            )}
          />

          <Controller
            control={control}
            name='password'
            render={({ field }) => (
              <Input<FormInputType>
                field={field}
                error={errors.password}
                textFieldRootProps={{
                  color: 'grass',
                  placeholder: 'Password',
                  size: '3',
                  variant: 'soft',
                  type: 'password',
                }}
              />
            )}
          />
          <Button disabled={isSubmitting} loading={isSubmitting} type='submit'>
            Register form
          </Button>
        </Flex>
      </form>
    </>
  );
};

export default SignupPage;
