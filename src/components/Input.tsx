/** @format */

import { Flex, Text, TextField } from '@radix-ui/themes';
import React from 'react';
import { ControllerRenderProps, FieldError, FieldValues } from 'react-hook-form';

interface InputProps<T extends FieldValues> {
  field: ControllerRenderProps<T>;
  error: FieldError | undefined;
  textFieldRootProps: TextField.RootProps;
}

const Input = <T extends FieldValues>({ field, error, textFieldRootProps }: InputProps<T>) => {
  return (
    <Flex direction={'column'}>
      <TextField.Root {...textFieldRootProps} {...field} />
      <Text color='red'>
        <label>{error && error.message}</label>
      </Text>
    </Flex>
  );
};

export default Input;
