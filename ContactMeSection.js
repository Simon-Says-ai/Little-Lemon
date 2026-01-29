import React from "react";
import { useFormik } from "formik";
import {
  Box,
  Button,
  FormControl,
  FormErrorMessage,
  FormLabel,
  Heading,
  Input,
  Select,
  Textarea,
  VStack,
} from "@chakra-ui/react";
import * as Yup from "yup";

const ContactMeSection = () => {
  // Mock submission handler
  const submit = async (url, data) => {
    const random = Math.random();
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (random > 0.5) resolve({ type: 'success', message: `Thanks for your submission ${data.firstName}, we will get back to you shortly!` });
        else reject({ type: 'error', message: 'Something went wrong, please try again later!' });
      }, 2000);
    });
  };

  const formik = useFormik({
    initialValues: {
      firstName: "",
      email: "",
      type: "hireMe",
      comment: "",
    },
    validationSchema: Yup.object({
      firstName: Yup.string().required("Required"),
      email: Yup.string().email("Invalid email address").required("Required"),
      comment: Yup.string().min(25, "Must be at least 25 characters").required("Required"),
    }),
    onSubmit: async (values, { resetForm }) => {
        try {
            const response = await submit('api/submit', values);
            alert(response.message); // In a real app, use a Toast or Alert Context
            resetForm();
        } catch (error) {
            alert(error.message);
        }
    },
  });

  return (
    <Box backgroundColor="#512DA8" py={16} spacing={8} id="contactme-section">
      <VStack w="1024px" p={32} alignItems="flex-start" m="0 auto">
        <Heading as="h1" color="white" id="contactme-section">
          Contact me
        </Heading>
        <Box p={6} rounded="md" w="100%">
          <form onSubmit={formik.handleSubmit}>
            <VStack spacing={4}>
              <FormControl isInvalid={formik.touched.firstName && formik.errors.firstName}>
                <FormLabel htmlFor="firstName" color="white">Name</FormLabel>
                <Input id="firstName" name="firstName" bg="white" {...formik.getFieldProps("firstName")} />
                <FormErrorMessage>{formik.errors.firstName}</FormErrorMessage>
              </FormControl>
              
              <FormControl isInvalid={formik.touched.email && formik.errors.email}>
                <FormLabel htmlFor="email" color="white">Email Address</FormLabel>
                <Input id="email" name="email" type="email" bg="white" {...formik.getFieldProps("email")} />
                <FormErrorMessage>{formik.errors.email}</FormErrorMessage>
              </FormControl>

              <FormControl>
                <FormLabel htmlFor="type" color="white">Type of enquiry</FormLabel>
                <Select id="type" name="type" bg="white" {...formik.getFieldProps("type")}>
                  <option value="hireMe">Freelance project proposal</option>
                  <option value="openSource">Open source consultancy session</option>
                  <option value="other">Other</option>
                </Select>
              </FormControl>

              <FormControl isInvalid={formik.touched.comment && formik.errors.comment}>
                <FormLabel htmlFor="comment" color="white">Your message</FormLabel>
                <Textarea id="comment" name="comment" height={250} bg="white" {...formik.getFieldProps("comment")} />
                <FormErrorMessage>{formik.errors.comment}</FormErrorMessage>
              </FormControl>

              <Button type="submit" colorScheme="purple" width="full" isLoading={formik.isSubmitting}>
                Submit
              </Button>
            </VStack>
          </form>
        </Box>
      </VStack>
    </Box>
  );
};

export default ContactMeSection;