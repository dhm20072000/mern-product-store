import { EditIcon, DeleteIcon } from '@chakra-ui/icons';
import { Button, Input, Box, Heading, HStack, IconButton, Image, Modal, ModalBody, ModalCloseButton, ModalContent, ModalHeader, ModalOverlay, Text, useColorModeValue, useDisclosure, useToast, VStack, ModalFooter} from '@chakra-ui/react';
import React, { useState } from 'react';
import { useProductStore } from '../store/product';
import Alert from './Alert';

const ProductCard = ({product}) => {

  const [updatedProduct, setUpdatedProduct] = useState(product);

  const textColor = useColorModeValue('gray.600', 'gray.200');
  const bg = useColorModeValue('white', 'gray.800');

  const {deleteProduct, updateProduct} = useProductStore();
  const toast = useToast();

  const [isAlertOpen, setIsAlertOpen] = useState(false);

  const onAlertOpen = () => setIsAlertOpen(true);
  const onAlertClose = () => setIsAlertOpen(false);

  const { isOpen, onOpen, onClose } = useDisclosure();

  const handleUpdatedProduct = async (pid, updatedProduct) => {
    const {success, message} = await updateProduct(pid, updatedProduct);
    onClose();

    if(!success){
      toast({
        title: 'Error',
        description: message,
        status: 'error',
        isClosable: true
      });
    }
    else{
      toast({
        title: 'Success',
        description: message,
        status: 'success',
        isClosable: true
      });
    }
    
  };

  const handleDelete = async (pid) => {
    onAlertOpen();
  };

  const delProduct = async () => {
    const {success, message} = await deleteProduct(product._id);

    if(!success){
      toast({
        title: 'Error',
        description: message,
        status: 'error',
        isClosable: true
      });
    }
    else{
      toast({
        title: 'Success',
        description: message,
        status: 'success',
        isClosable: true
      });
    }
  }

  return (
    <Box
      shadow='lg'
      rounded='lg'
      overflow='hidden'
      transition='all .3s'
      _hover={{ transform: 'translateX(-5px)', shadow: 'xl' }}
      bg={bg}
    >
      <Image
        src={product.image}
        alt={product.name}
        h={48}
        w='full'
        objectFit='cover'
      />

      <Box p={4}>
          <Heading as='h3' size='md' mb={2}>
            {product.name}
          </Heading>

          <Text
            fontWeight='bold'
            fontSize='xl'
            color={textColor}
            mb={4}
          >
            ${product.price}
          </Text>

          <HStack spacing={2}>
            <IconButton icon={<EditIcon />} onClick={onOpen} colorScheme='blue' />
            <IconButton icon={<DeleteIcon />} onClick={() => handleDelete()} colorScheme='red' />
          </HStack>
      </Box>

      <Alert 
        name={product.name}
        isOpen={isAlertOpen}
        onClose={onAlertClose}
        delProduct={delProduct}
      />

      <Modal
        isOpen={isOpen} 
        onClose={onClose}
      >
        <ModalOverlay>
          <ModalContent>
            <ModalHeader>Update Product</ModalHeader>
            <ModalCloseButton />
            <ModalBody>
              <VStack spacing={4}>
                <Input 
                  placeholder='Product Name'
                  name='name'
                  value={updatedProduct.name}
                  onChange={(e) => setUpdatedProduct({...updatedProduct, name: e.target.value})}
                />
    
                <Input 
                  placeholder='Price'
                  name='price'
                  type='number'
                  value={updatedProduct.price}
                  onChange={(e) => setUpdatedProduct({...updatedProduct, price: e.target.value})}
                />
    
                <Input 
                  placeholder='Image URL'
                  name='image'
                  value={updatedProduct.image}
                  onChange={(e) => setUpdatedProduct({...updatedProduct, image: e.target.value})}
                />
              </VStack>
            </ModalBody>

            <ModalFooter>
              <Button colorScheme='blue' mr={3} onClick={() => handleUpdatedProduct(product._id, updatedProduct)}>
                Update
              </Button>
              <Button variant='ghost' onClick={onClose}>
                Cancel
              </Button>
            </ModalFooter>
          </ModalContent>
        </ModalOverlay>
      </Modal>

    </Box>
  );
};

export default ProductCard;