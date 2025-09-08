/** @format */
'use client';

import React from 'react';
import { useForm, SubmitHandler, Controller } from 'react-hook-form';
import { Button, Flex, Heading, Text, TextField } from '@radix-ui/themes';
import * as zod from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';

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

  console.log(errors);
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
              <Flex direction={'column'}>
                <TextField.Root placeholder='test' size={'3'} variant='soft' color='grass' {...field} />
                <Text color='red'>
                  <label>{errors.email && errors.email.message}</label>
                </Text>
              </Flex>
            )}
          />

          <Controller
            control={control}
            name='firstName'
            render={({ field }) => (
              <Flex direction={'column'}>
                <TextField.Root placeholder='firstName' size={'3'} variant='soft' color='grass' {...field} />
                <Text color='red'>
                  <label>{errors.firstName && errors.firstName.message}</label>
                </Text>
              </Flex>
            )}
          />

          <Controller
            control={control}
            name='lastName'
            render={({ field }) => (
              <Flex direction={'column'}>
                <TextField.Root placeholder='last name' size={'3'} variant='soft' color='grass' {...field} />
                <Text color='red'>
                  <label>{errors.lastName && errors.lastName.message}</label>
                </Text>
              </Flex>
            )}
          />

          <Controller
            control={control}
            name='password'
            render={({ field }) => (
              <Flex direction={'column'}>
                <TextField.Root placeholder='password' size={'3'} variant='soft' color='grass' {...field} />
                <Text color='red'>
                  <label>{errors.password && errors.password.message}</label>
                </Text>
              </Flex>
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
