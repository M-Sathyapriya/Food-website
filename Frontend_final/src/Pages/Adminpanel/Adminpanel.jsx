import React, { useEffect, useState } from 'react';
import {
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper,
  Dialog, DialogTitle, DialogContent, DialogActions, TextField,
  IconButton, Stack, Button, Tooltip, Typography,
  Box
} from '@mui/material';
import { styled } from '@mui/material/styles';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import CloseIcon from '@mui/icons-material/Close';
import aboutBg from './../../Assets/AboutBg.jpg';

// Styled components
const HeroSection = styled(Box)(({ theme }) => ({
  position: 'relative',
  width: '100%',
  height: '500px',
  backgroundImage: `url(${aboutBg})`,
  backgroundRepeat: 'no-repeat',
  backgroundPosition: 'center center',
  backgroundSize: 'cover',
}));

const HeroOverlay = styled(Box)(({ theme }) => ({
  position: 'absolute',
  top: 0,
  left: 0,
  width: '100%',
  height: '100%',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  color: 'white',
  textAlign: 'center',
}));

const StyledTableCell = styled(TableCell)(({ theme }) => ({
  [`&.${theme.components?.MuiTableCell?.styleOverrides?.head}`]: {
    backgroundColor: theme.palette.common.black,
    color: theme.palette.common.white,
  },
  fontSize: 14,
}));

const StyledTableRow = styled(TableRow)(({ theme }) => ({
  '&:nth-of-type(odd)': {
    backgroundColor: theme.palette.action.hover,
  },
  '&:last-child td, &:last-child th': {
    border: 0,
  },
}));

const BootstrapDialog = styled(Dialog)(({ theme }) => ({
  '& .MuiDialogContent-root': {
    padding: theme.spacing(2),
  },
  '& .MuiDialogActions-root': {
    padding: theme.spacing(1),
  },
}));

export default function Adminpanel() {
  const [users, setUsers] = useState([]);
  const [orders, setOrders] = useState([]);
  const [open, setOpen] = useState(false);
  const [editUserData, setEditUserData] = useState({ _id: '', fullname: '', email: '' });
  const [editOrderData, setEditOrderData] = useState({ _id: '', email: '', shippingAddress: '' });

  const fetchUsers = async () => {
    try {
      const res = await fetch('http://localhost:3001/api/users');
      const data = await res.json();
      if (Array.isArray(data)) {
        setUsers(data);
      } else {
        console.error('Expected an array, but got:', data);
        setUsers([]);
      }
    } catch (err) {
      console.error('Error fetching users:', err);
    }
  };

  const fetchOrders = async () => {
    try {
      const res = await fetch('http://localhost:3001/api/shipping');
      const data = await res.json();
      if (Array.isArray(data)) {
        setOrders(data);
      } else {
        console.error('Expected an array, but got:', data);
        setOrders([]);
      }
    } catch (err) {
      console.error('Error fetching orders:', err);
    }
  };

  const deleteUser = async (id) => {
    const confirm = window.confirm('Are you sure you want to delete this user?');
    if (!confirm) return;

    try {
      const res = await fetch(`http://localhost:3001/api/users/${id}`, {
        method: 'DELETE'
      });
      const data = await res.json();

      if (res.ok) {
        alert(data.message);
        fetchUsers();
      } else {
        alert('Error: ' + data.message);
      }
    } catch (err) {
      console.error('Error deleting user:', err);
      alert('Failed to delete user.');
    }
  };

  const deleteOrder = async (id) => {
    const confirm = window.confirm('Are you sure you want to delete this order?');
    if (!confirm) return;

    try {
      const res = await fetch(`http://localhost:3001/api/shipping/${id}`, {
        method: 'DELETE'
      });
      const data = await res.json();

      if (res.ok) {
        alert(data.message);
        fetchOrders();
      } else {
        alert('Error: ' + data.message);
      }
    } catch (err) {
      console.error('Error deleting order:', err);
      alert('Failed to delete order.');
    }
  };

  const handleEditOpen = (user) => {
    setEditUserData({
      _id: user._id,
      fullname: user.fullname,
      email: user.email,
    });
    setOpen(true);
  };

  const handleEditOpenOrder = (order) => {
    setEditOrderData({
      _id: order._id,
      email: order.email,
      shippingAddress: order.shippingAddress,
    });
    setOpen(true);
  };

  const handleEditClose = () => {
    setOpen(false);
  };

  const handleInputChange = (event) => {
    const { name, value } = event.target;
    if (name === 'fullname' || name === 'email') {
      setEditUserData((prevData) => ({ ...prevData, [name]: value }));
    } else if (name === 'shippingAddress' || name === 'email') {
      setEditOrderData((prevData) => ({ ...prevData, [name]: value }));
    }
  };

  const handleUpdate = async () => {
    try {
      let updatedData;
      if (editUserData._id) {
        updatedData = await fetch(`http://localhost:3001/api/users/${editUserData._id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(editUserData),
        });
      } else if (editOrderData._id) {
        updatedData = await fetch(`http://localhost:3001/api/shipping/${editOrderData._id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(editOrderData),
        });
      }

      const result = await updatedData.json();
      if (updatedData.ok) {
        alert(result.message);
        handleEditClose();
        fetchUsers();
        fetchOrders();
      } else {
        alert('Error updating data: ' + result.message);
      }
    } catch (err) {
      console.error('Error updating data:', err);
      alert('Failed to update data.');
    }
  };

  useEffect(() => {
    fetchUsers();
    fetchOrders();
  }, []);

  return (
    <>
    <HeroSection>
        <HeroOverlay>
          <Box className="hero-content">
            <Typography variant="h1" component="h1" sx={{ fontSize: { xs: '32px', md: '48px' }, fontWeight: 'bold' }}>
              Admin Panel
            </Typography>
            <Typography variant="body1" sx={{ fontSize: { xs: '16px', md: '18px' }, mt: 1.25 }}>
              Home &gt; Admin Panel
            </Typography>
          </Box>
        </HeroOverlay>
      </HeroSection>
      <Typography variant="h4" gutterBottom>
        User Management
      </Typography>
      <TableContainer component={Paper}>
        <Table sx={{ minWidth: 700 }} aria-label="customized table">
          <TableHead>
            <TableRow>
              <StyledTableCell>Full Name</StyledTableCell>
              <StyledTableCell align="center">Email</StyledTableCell>
              <StyledTableCell align="center">Actions</StyledTableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {users.map((user) => (
              <StyledTableRow key={user._id}>
                <StyledTableCell component="th" scope="row">{user.fullname}</StyledTableCell>
                <StyledTableCell align="center">{user.email}</StyledTableCell>
                <StyledTableCell align="center">
                  <Stack direction="row" spacing={1} justifyContent="center">
                    <Tooltip title="Edit">
                      <IconButton color="primary" onClick={() => handleEditOpen(user)}>
                        <EditIcon />
                      </IconButton>
                    </Tooltip>
                    <Tooltip title="Delete">
                      <IconButton color="error" onClick={() => deleteUser(user._id)}>
                        <DeleteIcon />
                      </IconButton>
                    </Tooltip>
                  </Stack>
                </StyledTableCell>
              </StyledTableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      <Typography variant="h4" gutterBottom sx={{ mt: 5 }}>
        Order Management
      </Typography>
      <TableContainer component={Paper} sx={{ mt: 3 }}>
        <Table sx={{ minWidth: 700 }} aria-label="orders table">
          <TableHead>
            <TableRow>
              <StyledTableCell>Name</StyledTableCell>
              <StyledTableCell>Phone</StyledTableCell>
              <StyledTableCell>Email</StyledTableCell>
              <StyledTableCell>Address</StyledTableCell>
              <StyledTableCell>City</StyledTableCell>
              <StyledTableCell>Pincode</StyledTableCell>
              <StyledTableCell>Actions</StyledTableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {orders.map((order) => (
              <StyledTableRow key={order._id}>
                <StyledTableCell component="th" scope="row">{order.name}</StyledTableCell>
                <StyledTableCell component="th" scope="row">{order.phone}</StyledTableCell>
                <StyledTableCell component="th" scope="row">{order.email}</StyledTableCell>
                <StyledTableCell component="th" scope="row">{order.address}</StyledTableCell>
                <StyledTableCell component="th" scope="row">{order.city}</StyledTableCell>
                <StyledTableCell component="th" scope="row">{order.pincode}</StyledTableCell>
                <StyledTableCell align="center">
                  <Stack direction="row" spacing={1}>
                    <Tooltip title="Edit">
                      <IconButton color="primary">
                        <EditIcon />
                      </IconButton>
                    </Tooltip>
                    <Tooltip title="Delete">
                      <IconButton color="error">
                        <DeleteIcon />
                      </IconButton>
                    </Tooltip>
                  </Stack>
                </StyledTableCell>
              </StyledTableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Edit Modal for Users */}
      <BootstrapDialog onClose={handleEditClose} open={open}>
        <DialogTitle sx={{ m: 0, p: 2 }}>
          Edit User
          <IconButton
            aria-label="close"
            onClick={handleEditClose}
            sx={{ position: 'absolute', right: 8, top: 8, color: 'grey.500' }}
          >
            <CloseIcon />
          </IconButton>
        </DialogTitle>
        <DialogContent dividers>
          <Typography gutterBottom>
            Update the user details below:
          </Typography>
          <TextField
            label="Full Name"
            name="fullname"
            value={editUserData.fullname}
            onChange={handleInputChange}
            fullWidth
            margin="normal"
          />
          <TextField
            label="Email"
            name="email"
            value={editUserData.email}
            onChange={handleInputChange}
            fullWidth
            margin="normal"
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={handleEditClose}>Cancel</Button>
          <Button onClick={handleUpdate}>Update</Button>
        </DialogActions>
      </BootstrapDialog>
    </>
  );
}
